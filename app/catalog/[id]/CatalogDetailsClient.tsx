"use client";
import FeatureBlock from "@/app/components/FeatureBlock";
import { ReviewsBlock } from "@/app/components/ReviewsBlock";
import { Track } from "@/app/types";
import { getCampersById } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

export default function CatalogDetailsClient({ id }: { id: string }) {
  const [infoBlock, setInfoBlock] = useState("features");
  const { data: track } = useQuery<Track>({
    queryKey: ["campers", id],
    queryFn: () => getCampersById(id),
  });
  return (
    track && (
      <div>
        <div>
          <div className="flex justify-between items-center">
            <h2 className="text-[24px] font-semibold text-[var(--main)] leading-8">
              {track.name}
            </h2>
          </div>
          <div className="flex gap-4 mt-2 mb-4">
            <div className="flex gap-1 items-center">
              <svg width={16} height={16} style={{ fill: "#ffc531" }}>
                <use href="/sprite.svg#icon-star"></use>
              </svg>
              <p className="font-[400] text-[16px] leading-6 text-[var(--main)]">
                {track.rating} ({track.reviews?.length ?? 0} Reviews)
              </p>
            </div>
            <div className="flex gap-1 items-center">
              <svg width={16} height={16}>
                <use href="/sprite.svg#icon-map"></use>
              </svg>
              <p className="font-[400] text-[16px] leading-6 text-[var(--main)]">
                {track.location}
              </p>
            </div>
          </div>
          <h2 className="mb-7 text-[24px] font-semibold text-[var(--main)] leading-8">
            €{track.price}
          </h2>
        </div>
        <ul className="flex gap-12 mb-7">
          {track.gallery.map((image) => {
            return (
              <li key={image.original}>
                <Image
                  width={292}
                  height={312}
                  src={image.thumb}
                  alt={track.name}
                  className="w-[292px] h-[312px] object-cover rounded-lg"
                />
              </li>
            );
          })}
        </ul>
        <p className="font-[400] text-[16px] leading-6 text-[var(--text)] mb-[60px]">
          {track.description}
        </p>
        <div className="pb-6 mb-11 border-b border-b-[var(--gray-light)]">
          <ul className="flex gap-10 font-semibold text-[20px] leading-6 text-[var(--main)] cursor-pointer ">
            <li
              onClick={() => {
                setInfoBlock("feachures");
              }}
            >
              Features
            </li>
            <li
              onClick={() => {
                setInfoBlock("reviews");
              }}
            >
              Reviews
            </li>
          </ul>
        </div>
        {infoBlock === "features" ? (
          <FeatureBlock track={track} />
        ) : (
          <ReviewsBlock />
        )}
      </div>
    )
  );
}
