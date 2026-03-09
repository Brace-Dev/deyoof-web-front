/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Image from "next/image";
import { Search, X, MapPin, Loader2, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import DatePickers from "../date-pickers";
import { useDestinations, useFilterUrl } from "@/hooks";
import type {
  Destination,
  HotelsFilterState,
  SearchHistoryItem,
} from "@/types/hotel";
import { Link } from "@/navigation";

interface SearchCardProps {
  onFiltersChange?: (filters: Partial<HotelsFilterState>) => void;
}

function parseDate(str: string | undefined): Date | undefined {
  if (!str) return undefined;
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function SearchCard({ onFiltersChange }: SearchCardProps = {}) {
  const t = useTranslations();
  const { destinations, isLoading: destinationsLoading } = useDestinations();
  const { updateUrl, initialFilters } = useFilterUrl();

  const [dateFrom, setDateFrom] = useState<Date | undefined>(
    parseDate(initialFilters.date_from),
  );
  const [dateTo, setDateTo] = useState<Date | undefined>(
    parseDate(initialFilters.date_to),
  );

  const [searchTerm, setSearchTerm] = useState(initialFilters.search || "");
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>(
    () => {
      if (typeof window !== "undefined") {
        const savedHistory = localStorage.getItem("searchHistory");
        if (savedHistory) {
          const parsed = JSON.parse(savedHistory);
          return parsed.map((item: string | SearchHistoryItem) =>
            typeof item === "string" ? { text: item } : item,
          );
        }
      }
      return [];
    },
  );

  const searchRef = useRef<HTMLDivElement>(null);
  const hasInitializedFromDestination = useRef(false);

  useEffect(() => {
    if (
      !hasInitializedFromDestination.current &&
      destinations.length > 0 &&
      initialFilters.destination_id
    ) {
      const dest = destinations.find(
        (d) => d.id === initialFilters.destination_id,
      );

      if (dest) {
        hasInitializedFromDestination.current = true;
        setSearchTerm(dest.name);
        setSelectedDestination(dest);
      }
    }
  }, [destinations, initialFilters.destination_id]);

  useEffect(() => {
    const fromUrl = parseDate(initialFilters.date_from);
    const toUrl = parseDate(initialFilters.date_to);
    if (fromUrl) setDateFrom(fromUrl);
    if (toUrl) setDateTo(toUrl);
  }, [initialFilters.date_from, initialFilters.date_to]);

  const handleDateFromChange = (date: Date | undefined) => {
    setDateFrom(date);
    if (date && dateTo && dateTo <= date) {
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);
      setDateTo(nextDay);
    }
  };

  const handleDateToChange = (date: Date | undefined) => {
    setDateTo(date);
  };

  const saveToHistory = (text: string, destination?: Destination) => {
    if (!text.trim()) return;

    const item: SearchHistoryItem = {
      text,
      destination: destination
        ? { id: destination.id, name: destination.name }
        : undefined,
    };
    const newHistory = [
      item,
      ...searchHistory.filter((h) => h.text !== text),
    ].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem("searchHistory", JSON.stringify(newHistory));
  };

  const removeFromHistory = (itemToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newHistory = searchHistory.filter(
      (item) => item.text !== itemToRemove,
    );
    setSearchHistory(newHistory);
    localStorage.setItem("searchHistory", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("searchHistory");
  };

  const filteredDestinations = destinations.filter(
    (destination) =>
      (destination.name &&
        destination.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (destination.country &&
        destination.country.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (
      !destinationsLoading &&
      destinations.length > 0 &&
      searchHistory.length > 0
    ) {
      const validHistory = searchHistory.filter((item) => {
        if (!item.destination) return true;
        return destinations.some(
          (backendDest) =>
            String(backendDest.id) === String(item.destination?.id),
        );
      });

      if (validHistory.length !== searchHistory.length) {
        setSearchHistory(validHistory);
        localStorage.setItem("searchHistory", JSON.stringify(validHistory));
      }
    }
  }, [destinations, destinationsLoading, searchHistory, searchHistory.length]);

  const handleSelectDestination = (destination: Destination) => {
    setSearchTerm(destination.name);
    setSelectedDestination(destination);
    saveToHistory(destination.name, destination);
    setShowSuggestions(false);
  };

  const handleSelectHistory = (item: SearchHistoryItem) => {
    setSearchTerm(item.text);
    if (item.destination) {
      const dest = destinations.find((d) => d.id === item.destination!.id);
      setSelectedDestination(dest || null);
    } else {
      setSelectedDestination(null);
    }
    setShowSuggestions(false);
  };

  const handleSearch = () => {
    const searchValue = searchTerm.trim();

    // If everything is empty, we might as well just redirect to /search
    if (!searchValue && !dateFrom && !dateTo) {
      updateUrl({} as HotelsFilterState);
      return;
    }

    let destinationId =
      selectedDestination?.id || initialFilters.destination_id;

    // 1. Only try to match a destination if the user actually typed something
    if (searchValue) {
      const matchedDestination =
        selectedDestination &&
        selectedDestination.name.toLowerCase() === searchValue.toLowerCase()
          ? selectedDestination
          : filteredDestinations[0];

      if (matchedDestination) {
        setSearchTerm(matchedDestination.name);
        setSelectedDestination(matchedDestination);
        saveToHistory(matchedDestination.name, matchedDestination);
        destinationId = matchedDestination.id;
      }
      // Note: We don't "return" or alert anymore if no match is found,
      // allowing the search to proceed with just dates/filters.
    } else {
      // If search box is empty, clear the destination selection
      destinationId = undefined;
      setSelectedDestination(null);
    }

    // 2. Construct filters preserving existing values (like prices)
    const newFilters: Partial<HotelsFilterState> = {
      ...initialFilters,
      destination_id: destinationId,
      // If there's no destination but there is text, you might want to pass it as 'search'
      // otherwise, keep it undefined to rely on other filters
      search: !destinationId && searchValue ? searchValue : undefined,
      date_from: dateFrom ? formatYMD(dateFrom) : undefined,
      date_to: dateTo ? formatYMD(dateTo) : undefined,
    };

    // 3. Trigger the update
    updateUrl(newFilters as HotelsFilterState);
    onFiltersChange?.(newFilters);
    setShowSuggestions(false);
  };

  // const handleKeyPress = (e: React.KeyboardEvent) => {
  //   if (e.key === "Enter") {
  //     handleSearch();
  //   }
  // };

  const showSearchHistory = showSuggestions && !searchTerm;
  const showFilteredResults = showSuggestions && searchTerm;

  return (
    <div className="bg-white shadow-md rounded-xl p-4 text-xs sm:text-base">
      <div className="flex flex-wrap justify-center sm:justify-normal lg:flex-nowrap sm:gap-4 gap-4 items-center h-full">
        <div
          ref={searchRef}
          className="relative border border-black/20 rounded-lg p-2 w-full h-fit"
        >
          <div className="flex gap-2 items-center">
            <Image
              src={"/icons/map-pin-icon.svg"}
              alt=""
              width={16}
              height={16}
              loading="lazy"
              className="sm:w-4 sm:h-4 w-3 h-3"
            />
            <label className="sm:text-sm text-gray-600">
              {t("index.destination_or_hotel")}
            </label>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSelectedDestination(null);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            // onKeyPress={handleKeyPress}
            placeholder={t("index.search_destination")}
            className="w-full p-0 px-4 border-gray-300 sm:text-sm focus:outline-none focus:border-blue-600 h-auto"
          />

          {showSuggestions && (
            <div className="absolute scrollbar-hide p-4 top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 max-h-60 overflow-y-auto z-50 shadow-lg">
              {showSearchHistory && searchHistory.length > 0 && (
                <>
                  <div className="px-3 pb-2 flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {t("index.last_search_results")}
                    </span>
                    <button
                      onClick={clearHistory}
                      className="text-xs  font-medium text-blue-500 hover:text-blue-700"
                    >
                      {t("index.clear")}
                    </button>
                  </div>
                  {searchHistory.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => handleSelectHistory(item)}
                      className="flex justify-between items-center px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <span className="text-gray-700 text-sm">{item.text}</span>
                      <button
                        onClick={(e) => removeFromHistory(item.text, e)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </>
              )}

              {showSearchHistory && (
                <>
                  <div className="px-3 py-2 pb-0 mt-4">
                    <span className="text-sm text-gray-500">
                      {t("index.common_destination")}
                    </span>
                  </div>
                  {destinationsLoading ? (
                    <div className="flex items-center justify-center p-4">
                      <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                    </div>
                  ) : (
                    destinations.slice(0, 5).map((destination) => (
                      <div
                        key={destination.id}
                        onClick={() => handleSelectDestination(destination)}
                        className="flex text-gray-600 items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{destination.name}</span>
                      </div>
                    ))
                  )}
                </>
              )}

              {showFilteredResults && (
                <>
                  {destinationsLoading ? (
                    <div className="flex items-center justify-center p-4">
                      <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                    </div>
                  ) : filteredDestinations.length > 0 ? (
                    filteredDestinations.map((destination) => (
                      <div
                        key={destination.id}
                        onClick={() => handleSelectDestination(destination)}
                        className="flex justify-between items-center p-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900 text-sm">
                            {destination.name}
                          </span>
                          <span className="text-xs text-gray-500">
                            {destination.country}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-center text-gray-500 text-sm">
                      {t("index.no_search_results")} {searchTerm}
                    </div>
                  )}

                  <div
                    onClick={handleSearch}
                    className="px-3 py-2 bg-blue-50 hover:bg-blue-100 cursor-pointer border-t border-gray-200 flex items-center justify-between"
                  >
                    <span className="text-blue-600 font-medium text-sm">
                      {t("index.search_for")} {searchTerm}
                    </span>
                    <Search className="w-4 h-4 text-blue-600" />
                  </div>
                </>
              )}
            </div>
          )}
        </div>
        <div className="w-full h-full border border-black/20 rounded-lg p-2">
          <DatePickers
            dateFrom={dateFrom}
            dateTo={dateTo}
            onDateFromChange={handleDateFromChange}
            onDateToChange={handleDateToChange}
          />
        </div>

        <Button
          onClick={handleSearch}
          className="px-6 sm:min-w-28 min-w-max cursor-pointer w-full sm:w-auto flex gap-2 items-center rounded-full bg-linear-to-r from-blue-800 text-white hover:from-blue-900 disabled:opacity-75 disabled:from-gray-900 disabled:to-gray-600 disabled:cursor-not-allowed transition-colors sm:py-3 py-1 h-auto"
        >
          <Search className="w-5 h-5" />
          <span>{t("index.search")}</span>
        </Button>
        <Link
          href="/search"
          className="sm:min-w-28 min-w-max cursor-pointer w-full sm:w-auto"
          onClick={() => {
            // 1. Reset local UI states
            setSearchTerm("");
            setSelectedDestination(null);
            setDateFrom(undefined);
            setDateTo(undefined);

            // 2. Clear the URL parameters explicitly.
            // Ensure we are passing an empty object and the hook supports full replacement.
            updateUrl({
              destination_id: undefined,
              search: undefined,
              date_from: undefined,
              date_to: undefined,
              // Add any other filter keys you use (like price_min, etc.)
            } as HotelsFilterState);

            // 3. IMMEDIATELY notify the parent to fetch without parameters.
            // This stops 'destination_id' from being passed to the backend.
            onFiltersChange?.({
              destination_id: undefined,
              search: undefined,
              date_from: undefined,
              date_to: undefined,
            });
          }}
        >
          <Button
            variant="destructive"
            className="px-6 sm:min-w-28 min-w-max cursor-pointer w-full sm:w-auto flex gap-2 items-center rounded-full bg-red-600 hover:bg-red-500 transition-colors sm:py-3 py-1 h-auto text-white"
          >
            <Trash2 className="w-5 h-5" />
            <span>{t("index.clear")}</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
