"use client";

import { useState } from "react";
import { useFilterStore } from "@/lib/filterStore";
import FilterCard from "./ui/FilterCard";

export default function VehicleType() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const { setSearchQuery, clearSearchQuery } = useFilterStore();

  const toggleCard = (cardName: string) => {
    if (activeCard === cardName) {
      setActiveCard(null);
      clearSearchQuery("form");
    } else {
      setActiveCard(cardName);
      setSearchQuery(`form=${encodeURIComponent(cardName)}`);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-[20px] font-semibold text-[var(--main)] leading-6 mb-4">
        Vehicle type
      </h3>
      <hr className="border-t border-gray-200 mb-4" />

      <ul className="flex gap-4 flex-wrap">
        <FilterCard
          svg="/sprite.svg#icon-grid-1x2"
          textContent="Van"
          isActive={activeCard === "Van"}
          onClick={() => toggleCard("Van")}
        />
        <FilterCard
          svg="/sprite.svg#icon-grid2x2"
          textContent="Fully Integrated"
          isActive={activeCard === "Fully Integrated"}
          onClick={() => toggleCard("Fully Integrated")}
        />
        <FilterCard
          svg="/sprite.svg#icon-grid-3x3"
          textContent="Alcove"
          isActive={activeCard === "Alcove"}
          onClick={() => toggleCard("Alcove")}
        />
      </ul>
    </div>
  );
}
