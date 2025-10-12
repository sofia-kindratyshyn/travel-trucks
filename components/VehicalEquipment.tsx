"use client";

import { useFilterStore } from "@/lib/filterStore";
import FilterCard from "./ui/FilterCard";
import { useState } from "react";

export default function VehicleEquipment() {
  const [activeCards, setActiveCards] = useState<string[]>([]);
  const { setSearchQuery } = useFilterStore();

  const toggleCard = (cardName: string) => {
    setActiveCards((prev) =>
      prev.includes(cardName)
        ? prev.filter((c) => c !== cardName)
        : [...prev, cardName]
    );

    // if (!searchQuery.split("&").includes(cardName.toLowerCase())) {
    //   setSearchQuery(cardName);
    // } else {
    //   clearSearchQuery(cardName);
    // }
  };

  return (
    <div>
      <h3 className="text-[20px] font-semibold text-[var(--main)] leading-6 mb-4">
        Vehicle equipment
      </h3>
      <hr className="border-t border-gray-200 mb-4" />

      <ul className="flex flex-wrap gap-4">
        <FilterCard
          svg="/sprite.svg#icon-wind"
          textContent="AC"
          isActive={activeCards.includes("AC")}
          onClick={() => {
            toggleCard("AC");
            setSearchQuery("AC=true");
          }}
        />
        <FilterCard
          svg="/sprite.svg#icon-diagram"
          textContent="Automatic"
          isActive={activeCards.includes("Automatic")}
          onClick={() => {
            toggleCard("Automatic");
            setSearchQuery("transmission=automatic");
          }}
        />
        <FilterCard
          svg="/sprite.svg#icon-cup-hot"
          textContent="Kitchen"
          isActive={activeCards.includes("Kitchen")}
          onClick={() => {
            toggleCard("Kitchen");
            setSearchQuery("kitchen=true");
          }}
        />
        <FilterCard
          svg="/sprite.svg#icon-tv"
          textContent="TV"
          isActive={activeCards.includes("TV")}
          onClick={() => {
            toggleCard("TV");
            setSearchQuery("TV=true");
          }}
        />
        <FilterCard
          svg="/sprite.svg#icon-bath"
          textContent="Bathroom"
          isActive={activeCards.includes("Bathroom")}
          onClick={() => {
            toggleCard("Bathroom");
            setSearchQuery("bathroom=true");
          }}
        />
      </ul>
    </div>
  );
}
