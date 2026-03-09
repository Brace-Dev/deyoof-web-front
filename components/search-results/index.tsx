"use client";

import { useHotels } from "@/hooks";
import HotelFilterSidebar from "./filter-sidebar";
import HotelCard from "./hotel-card";
import SearchCard from "./search-card";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function SearchResults() {
  const t = useTranslations();
  const {
    hotels,
    isLoading,
    error,
    pagination,
    filters,
    page,
    setFilters,
    // resetFilters,
    setPage,
  } = useHotels();

  // Calculate displayed range
  const startItem = pagination ? (page - 1) * pagination.limit + 1 : 0;
  const endItem = pagination
    ? Math.min(page * pagination.limit, pagination.total)
    : 0;

  return (
    <>
      <div className="mb-6">
        <SearchCard onFiltersChange={setFilters} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4">
        <div className="lg:col-span-1 order-last lg:order-first">
          {/* <HotelFilterSidebar
            onFilterChange={setFilters}
            onClear={resetFilters}
            pagination={pagination}
            isLoading={isLoading}
            initialFilters={filters}
          /> */}
          <HotelFilterSidebar
            onFilterChange={setFilters}
            // Remove this line or leave it empty if you want the Sidebar's internal
            // handleClear to take control of the partial reset.
            // onClear={resetFilters}
            pagination={pagination}
            isLoading={isLoading}
            initialFilters={filters}
          />
        </div>
        <div className="lg:col-span-3 space-y-4">
          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          )}

          {/* Error State */}
          {error && !isLoading && (
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">{error}</p>
              <Button variant="outline" onClick={() => setPage(1)}>
                {t("index.try_again")}
              </Button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && hotels.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">{t("index.no_hotels_found")}</p>
            </div>
          )}

          {/* Hotels List */}
          {!isLoading &&
            !error &&
            hotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                dateFrom={filters.date_from}
                dateTo={filters.date_to}
              />
            ))}

          {/* Pagination */}
          {!isLoading && !error && pagination && pagination.pages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200">
              {/* Results info */}
              <p className="text-sm text-gray-500">
                {t("index.showing")} {startItem}-{endItem} {t("index.of")}{" "}
                {pagination.total} {t("index.results")}
              </p>

              {/* Page controls */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1}
                  className="flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4" />
                  {t("index.previous")}
                </Button>

                {/* Page numbers */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, pagination.pages) }).map(
                    (_, idx) => {
                      // Show pages around current page
                      let pageNum: number;
                      if (pagination.pages <= 5) {
                        pageNum = idx + 1;
                      } else if (page <= 3) {
                        pageNum = idx + 1;
                      } else if (page >= pagination.pages - 2) {
                        pageNum = pagination.pages - 4 + idx;
                      } else {
                        pageNum = page - 2 + idx;
                      }

                      return (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setPage(pageNum)}
                          className="w-8 h-8 p-0"
                        >
                          {pageNum}
                        </Button>
                      );
                    },
                  )}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page + 1)}
                  disabled={page >= pagination.pages}
                  className="flex items-center gap-1"
                >
                  {t("index.next")}
                  <ChevronLeft className="w-4 h-4 rotate-180 rtl:rotate-0" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
