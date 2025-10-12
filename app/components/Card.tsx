import Image from "next/image";
import { Track } from "../types";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

// const features = [
//   { key: "kitchen", label: "Kitchen", icon: "/sprite.svg#icon-cup-hot" },
//   { key: "bathroom", label: "Bathroom", icon: "/sprite.svg#icon-bath" },
//   { key: "AC", label: "AC", icon: "/sprite.svg#icon-wind" },
//   { key: "TV", label: "TV", icon: "/sprite.svg#icon-tv" },
//   { key: "radio", label: "Radio", icon: "/sprite.svg#icon-radio" },
//   {
//     key: "refrigerator",
//     label: "Refrigerator",
//     icon: "/sprite.svg#icon-fridge",
//   },
//   { key: "microwave", label: "Microwave", icon: "/sprite.svg#icon-microwave" },
//   { key: "gas", label: "Gas", icon: "/sprite.svg#icon-gas" },
//   { key: "water", label: "Water", icon: "/sprite.svg#icon-water" },
// ];

// {
//   features.map(
//     (feature) =>
//       track[feature.key as keyof Track] && (
//         <Badge
//           key={feature.key}
//           svg={feature.icon}
//           textContent={feature.label}
//         />
//       )
//   );
// }

export default function Card({ track }: { track: Track }) {
  if (!track) {
    return <p>There was error while getting tracks</p>;
  }
  return (
    <div className="flex gap-6 border border-[var(--gray-light)] rounded-[20px] p-6 max-w-[max-content]">
      <Image
        src={track.gallery[0].original}
        alt={track.name}
        width={292}
        height={320}
        className="w-[292px] h-[320px] rounded-[10px] object-cover"
      ></Image>
      <div className="flex flex-col gap-6 min-w-[524px]">
        <div>
          <div className="flex justify-between items-center">
            <h2 className="text-[24px] font-semibold text-[var(--main)] leading-8">
              {track.name}
            </h2>
            <div className="flex gap-3 items-center">
              <h2 className="text-[24px] font-semibold text-[var(--main)] leading-8">
                €{track.price}
              </h2>
              <svg width={26} height={24}>
                <use href="/sprite.svg#icon-heard"></use>
              </svg>
            </div>
          </div>
          <div className="flex gap-4 mt-2">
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
        </div>
        <p className="truncate font-[400] text-[16px] leading-6 text-[var(--text)] max-w-[524px]">
          {track.description}
        </p>
        <div>
          <ul className="flex gap-3 flex-wrap">
            {track.kitchen && (
              <Badge svg="/sprite.svg#icon-cup-hot" textContent="Kitchen" />
            )}
            <Badge
              svg="/sprite.svg#icon-cup-hot"
              textContent={
                track.engine.charAt(0).toUpperCase() + track.engine.slice(1)
              }
            />
            <Badge
              svg="/sprite.svg#icon-cup-hot"
              textContent={
                track.transmission.charAt(0).toUpperCase() +
                track.transmission.slice(1)
              }
            />
            {track.AC && <Badge svg="/sprite.svg#icon-wind" textContent="AC" />}
          </ul>
        </div>
        <Button textContent="Show more" linkHref={`/catalog/${track.id}`} />
      </div>
    </div>
  );
}
