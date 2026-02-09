import { Suspense } from "react";
import Breadcrumb from "@/components/breadcrumb";
import MobileApps from "@/components/mobile-apps";
import SearchResults from "@/components/search-results";
import { Loader2 } from "lucide-react";

export default function Search() {
  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        title="index.search_results"
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.search_results",
          },
        ]}
      />
      <div>
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          }
        >
          <SearchResults />
        </Suspense>
      </div>
      <MobileApps />
    </div>
  );
}
