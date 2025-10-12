"use client";

import { useFilterStore } from "@/lib/filterStore";
import VehicalEquipment from "./VehicalEquipment";
import VehicalType from "./VehicalType";
import { getCampers } from "@/lib/api";

export default function FiltersBlock() {
  const { searchQuery } = useFilterStore();
  const handleSearch = () => {
    getCampers({ page: 1, searchQuery }).then((data) => console.log(data));
  };
  return (
    <>
      <div className="flex flex-col gap-2 ">
        <p className="font-normal text-[16px] leading-6 text-[var(--gray)]">
          Location
        </p>
        <div className="flex gap-1 items-center pl-5 pt-4 pb-4 bg-[var(--inputs)] rounded-[12px] mb-10">
          <svg width={16} height={16}>
            <use href="/sprite.svg#icon-map"></use>
          </svg>
          <p className="font-[400] text-[16px] leading-6 text-[var(--main)]">
            {"Ukraine, Kyiv"}
          </p>
        </div>
        <p className="font-normal text-[16px] leading-6 text-[var(--gray)] mb-8">
          Filters
        </p>
        <VehicalEquipment />
        <VehicalType />
        <button
          className="mt-10 bg-[var(--button)] hover:bg-[var(--button-hover)] w-[166px] text-[16px] text-white font-[500] pt-4 pb-4 rounded-[200px] tracking-[-0.01em] main-animation"
          onClick={() => handleSearch()}
        >
          Search
        </button>
      </div>
    </>
  );
}
