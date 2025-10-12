import FiltersBlock from "@/components/FiltersBlock";
import CatalogClient from "./CatalogClientPage";

export default function Catalog() {
  return (
    <main className="flex pl-16 pr-16 pb-14 pt-12">
      <div className="w-[30%]">
        <FiltersBlock />
      </div>
      <div className="w-[70%] flex flex-col items-center">
        <CatalogClient />
      </div>
    </main>
  );
}
