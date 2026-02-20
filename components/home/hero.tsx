/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Image from "next/image";
import { Search, X, MapPin, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import DatePickers from "../date-pickers";
import { useRouter } from "@/navigation";
import { useDestinations } from "@/hooks";
import type { Destination, SearchHistoryItem } from "@/types/hotel";

function formatYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function Hero() {
  const t = useTranslations();
  const router = useRouter();
  const { destinations, isLoading: isLoadingDestinations } = useDestinations();

  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Initialize search history with localStorage data using lazy initial state
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>(
    () => {
      if (typeof window !== "undefined") {
        const savedHistory = localStorage.getItem("search-history");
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

  // Save search to history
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
    localStorage.setItem("search-history", JSON.stringify(newHistory));
  };

  // Remove item from history
  const removeFromHistory = (itemToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newHistory = searchHistory.filter(
      (item) => item.text !== itemToRemove,
    );
    setSearchHistory(newHistory);
    localStorage.setItem("search-history", JSON.stringify(newHistory));
  };

  // Clear all history
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("search-history");
  };

  // Filter destinations based on search term
  const filteredDestinations = destinations.filter(
    (destination) =>
      (destination.name &&
        destination.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (destination.country &&
        destination.country.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  // Handle click outside to close suggestions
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

  // Synchronize history with valid destinations from backend
  useEffect(() => {
    // 1. Only proceed if loading is finished and we actually have destinations to compare against
    if (
      !isLoadingDestinations &&
      destinations.length > 0 &&
      searchHistory.length > 0
    ) {
      const validHistory = searchHistory.filter((item) => {
        // 2. If it's a plain text search (no destination object), it's always valid
        if (!item.destination) return true;

        // 3. Check if the destination ID from history exists in the backend response
        // We use String() comparison to avoid issues with number vs string types
        return destinations.some(
          (backendDest) =>
            String(backendDest.id) === String(item.destination?.id),
        );
      });

      // 4. Only update state and localStorage if something was actually filtered out
      if (validHistory.length !== searchHistory.length) {
        setSearchHistory(validHistory);
        localStorage.setItem("search-history", JSON.stringify(validHistory));
      }
    }
  }, [
    destinations,
    isLoadingDestinations,
    searchHistory,
    searchHistory.length,
  ]);

  // Handle destination selection
  const handleSelectDestination = (destination: Destination) => {
    setSearchTerm(destination.name);
    setSelectedDestination(destination);
    saveToHistory(destination.name, destination);
    setShowSuggestions(false);
  };

  // Handle search history selection
  const handleSelectHistory = (item: SearchHistoryItem) => {
    setSearchTerm(item.text);
    if (item.destination) {
      const dest = destinations.find((d) => d.id === item.destination!.id);
      setSelectedDestination(
        dest ??
          ({
            id: item.destination.id,
            name: item.destination.name,
            image: "",
          } as Destination),
      );
    } else {
      setSelectedDestination(null);
    }
    setShowSuggestions(false);
  };

  // Handle search submission
const handleSearch = () => {
    const searchValue = searchTerm.trim();
    if (!searchValue) return;

    // 1. Find the best match
    // Check if we already have a selection OR find the first item in the filtered list
    const matchedDestination = 
      (selectedDestination && selectedDestination.name.toLowerCase() === searchValue.toLowerCase()) 
      ? selectedDestination 
      : destinations.find((d) => 
          d.name.toLowerCase().includes(searchValue.toLowerCase()) ||
          d.country?.toLowerCase().includes(searchValue.toLowerCase())
        );

    // 2. If no match exists at all in the list, block navigation
    if (!matchedDestination) {
      alert(`${t("index.no_search_results")} ${searchValue}`);
      return; 
    }

    // 3. If a match was found (even if typed manually), use its ID
    const params = new URLSearchParams();
    
    // Update local state to show the user which one was picked
    setSearchTerm(matchedDestination.name);
    setSelectedDestination(matchedDestination);
    
    saveToHistory(matchedDestination.name, matchedDestination);
    params.set("destination_id", matchedDestination.id.toString());

    if (dateFrom) params.set("date_from", formatYMD(dateFrom));
    if (dateTo) params.set("date_to", formatYMD(dateTo));

    // 4. Navigate only now (on button click or Enter key)
    router.push(`/search?${params.toString()}`);
    setShowSuggestions(false);
  };

  // Show suggestions based on current state
  const showSearchHistory = showSuggestions && !searchTerm;
  const showFilteredResults = showSuggestions && searchTerm;

  return (
    <div className="relative h-[calc(100vh)] text-muted-foreground text-lg">
      <div className="">
        <Image
          loading="eager"
          src={"/imgs/hero.png"}
          alt=""
          width={5000}
          height={5000}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
      </div>
      <div className="h-full w-full flex justify-center items-center relative">
        <div className="relative md:p-8 sm:p-6 p-4 rounded-lg w-full max-w-3xl mx-8 bg-white space-y-4">
          <div className="space-y-2">
            <div className="flex gap-2 items-center">
              <Image
                loading="eager"
                src={"/icons/map-pin-icon.svg"}
                alt=""
                width={100}
                height={100}
                className="sm:w-3 w-3"
              />
              <h3 className="text-sm">{t("index.destination_or_hotel")}</h3>
            </div>

            {/* Custom Search Input */}
            <div ref={searchRef} className="relative">
              <div className="relative">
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
                  className="w-full p-3 ps-2 border-b rounded-none border-gray-300 sm:text-sm text-xs focus:outline-none focus:ring-0 focus:ring-offset-0 focus:border-b-blue-600 focus:text-black"
                />
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && (
                <div className="absolute scrollbar-hide p-4 top-full left-0 right-0 bg-white border border-gray-300 rounded-none mt-1 max-h-60 overflow-y-auto z-50">
                  {/* Search History Section */}
                  {showSearchHistory && searchHistory.length > 0 && (
                    <>
                      <div className="px-3 pb-2 flex justify-between items-center">
                        <div className="flex items-center gap-2 sm:text-md font-bold text-black">
                          <span className="sm:text-md text-xs">
                            {t("index.last_search_results")}
                          </span>
                        </div>
                        <button
                          onClick={clearHistory}
                          className="sm:text-md text-xs font-medium text-blue-500 hover:text-blue-700"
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
                          <div className="flex items-center gap-3">
                            <span className="text-gray-700 sm:text-md text-xs">
                              {item.text}
                            </span>
                          </div>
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

                  {/* Common Search Suggestions */}
                  {showSearchHistory && (
                    <>
                      {destinations.length > 0 && (
                        <div className="px-3 py-2 pb-0 mt-4">
                          <div className="flex sm:text-lg font-bold items-center gap-2 text-black">
                            <span className="sm:text-md text-xs">
                              {t("index.common_destination")}
                            </span>
                          </div>
                        </div>
                      )}
                      {isLoadingDestinations ? (
                        <div className="flex items-center justify-center py-4">
                          <Loader2 className="size-4 animate-spin text-muted-foreground" />
                        </div>
                      ) : (
                        destinations.slice(0, 5).map((destination) => (
                          <div
                            key={destination.id}
                            onClick={() => handleSelectDestination(destination)}
                            className="sm:text-md text-xs flex text-muted-foreground justify-between items-center px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                          >
                            <div className="flex gap-2 items-center">
                              <MapPin className="size-4" />
                              <span>{destination.name}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </>
                  )}

                  {/* Filtered Results Section */}
                  {showFilteredResults && (
                    <>
                      {filteredDestinations.length > 0 ? (
                        filteredDestinations.map((destination) => (
                          <div
                            key={destination.id}
                            onClick={() => handleSelectDestination(destination)}
                            className="flex justify-between items-center p-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                          >
                            <div className="flex flex-col">
                              <span className="font-medium text-gray-900">
                                {destination.name}
                              </span>
                              <span className="text-xs text-gray-500">
                                {destination.country}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-3 text-center text-gray-500">
                          {t("index.no_search_results")}
                          {searchTerm}
                        </div>
                      )}

                      {/* Free search option */}
                      <div
                        onClick={handleSearch}
                        className="px-3 py-2 bg-blue-50 hover:bg-blue-100 cursor-pointer border-t border-gray-200 flex items-center justify-between"
                      >
                        <span className="text-blue-600 font-medium">
                          {t("index.search_for")}
                          {searchTerm}
                        </span>
                        <Search className="size-5 text-blue-600" />
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4 flex-col">
            <DatePickers
              dateFrom={dateFrom}
              dateTo={dateTo}
              onDateFromChange={setDateFrom}
              onDateToChange={setDateTo}
            />
          </div>

          <hr className="border-black/20" />

          {/* <div className="flex flex-wrap md:gap-4 gap-2 items-center">
            <div className="sm:text-md text-xs">{t("index.common_search")}</div>
            {destinations.slice(0, 3).map((destination, index) => (
              <div
                key={index}
                className="bg-muted p-2 sm:text-md text-xs rounded-md cursor-pointer hover:bg-gray-200 transition-colors"
                onClick={() => handleSelectDestination(destination)}
              >
                {destination.name}
              </div>
            ))}
          </div> */}

          {/* Search Button */}
          <Button
            onClick={handleSearch}
            disabled={!searchTerm.trim()}
            className="px-10 sm:min-w-32 cursor-pointer min-w-24 flex gap-2 items-center rounded-full absolute -bottom-4 start-[50%] rtl:translate-x-[50%] translate-x-[-50%] w-fit bg-linear-to-r from-blue-800 text-white hover:from-blue-900 disabled:opacity-75 disabled:from-gray-900 disabled:to-gray-600 disabled:cursor-not-allowed transition-colors sm:py-3 py-1 h-auto"
          >
            <Search className="size-5" />
            <span>{t("index.search")}</span>
          </Button>
        </div>
      </div>
      <h2 className="absolute bottom-0 lg:text-[9.5rem] md:text-9xl sm:text-8xl text-3xl w-full text-center font-bold bg-linear-to-t from-[#000000B2]/70 to-[#C3C3C300]/0 bg-clip-text text-transparent pb-4">
        {t("index.explore_world")}
      </h2>
    </div>
  );
}
