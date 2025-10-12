"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getCampers } from "@/lib/api";
import { Track } from "../types";
import Card from "@/components/ui/Card";

export default function CatalogClient() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    isLoading,
  } = useInfiniteQuery<Track[], Error>({
    queryKey: ["campers"],
    queryFn: ({ pageParam = 1 }) => getCampers({ page: pageParam as number }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length === 0) return undefined;
      return allPages.length + 1;
    },
  });

  if (isLoading)
    return (
      <p className="self-center text-[16px] text-[var(--main)] m-auto font-[500] tracking-[-0.01em]">
        Loading...
      </p>
    );
  if (isError) return <p>Error while loading data</p>;

  return (
    <>
      <ul className="flex flex-col gap-8 items-center">
        {data?.pages.flatMap((page) =>
          page.map((item: Track) => (
            <li key={item.id}>
              <Card track={item} />
            </li>
          ))
        )}
      </ul>

      <button
        disabled={!hasNextPage || isFetchingNextPage}
        onClick={() => fetchNextPage()}
        className="inline-flex justify-center border border-[var(--gray-light)] hover:border-[var(--button-hover)] text-[16px] text-[var(--main)] self-center mt-10 font-[500] w-[166px] pt-4 pb-4 rounded-[200px] tracking-[-0.01em] main-animation"
      >
        {isFetchingNextPage
          ? "Loading..."
          : hasNextPage
          ? "Load More"
          : "No more data"}
      </button>
    </>
  );
}
