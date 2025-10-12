"use client";
import { useQuery } from "@tanstack/react-query";
import { getCampers } from "@/lib/api";
import Card from "../components/Card";
import { Track } from "../types";
import { useState } from "react";

export default function CatalogClient() {
  const [visibleCount, setVisibleCount] = useState(4);
  const { data } = useQuery<Track[]>({
    queryKey: ["campers"],
    queryFn: () => getCampers(),
  });

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + 4);
  };
  return (
    <ul className="flex flex-col gap-8 items-center">
      {data &&
        data.slice(0, visibleCount).map((item: Track) => (
          <li key={item.id}>
            <Card track={item} />
          </li>
        ))}
      {data && data?.length > visibleCount && (
        <button
          className="inline-flex justify-center border border-[var(--gray-light)] hover:border-[var(--button-hover)] text-[16px] text-[var(--main)] font-[500] w-[166px] pt-4 pb-4 rounded-[200px] tracking-[-0.01em] main-animation"
          onClick={handleLoadMore}
        >
          Load More
        </button>
      )}
    </ul>
  );
}
