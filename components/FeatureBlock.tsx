import { Track } from "../app/types";
import BookingForm from "./BookingForm";
import Badge from "./ui/Badge";

const features = [
  { key: "kitchen", label: "Kitchen", icon: "/sprite.svg#icon-cup-hot" },
  { key: "bathroom", label: "Bathroom", icon: "/sprite.svg#icon-bath" },
  { key: "AC", label: "AC", icon: "/sprite.svg#icon-wind" },
  { key: "TV", label: "TV", icon: "/sprite.svg#icon-tv" },
  { key: "radio", label: "Radio", icon: "/sprite.svg#icon-radio" },
  {
    key: "refrigerator",
    label: "Refrigerator",
    icon: "/sprite.svg#icon-refrigerator",
  },
  { key: "microwave", label: "Microwave", icon: "/sprite.svg#icon-microwave" },
  { key: "gas", label: "Gas", icon: "/sprite.svg#icon-gas" },
  { key: "water", label: "Water", icon: "/sprite.svg#icon-water" },
];

export default function FeatureBlock({ track }: { track: Track }) {
  return (
    <div className="w-[100%] flex gap-10">
      <div className="flex flex-col gap-[100px] pt-11 pb-11 pl-[52px] pr-[52px] bg-[var(--inputs)] w-[50%] rounded-[10px]">
        <ul className="flex gap-2 max-w-[527px] flex-wrap">
          {features.map((feature) =>
            track[feature.key as keyof Track] === true ? (
              <Badge
                key={feature.key}
                svg={feature.icon}
                textContent={feature.label}
              />
            ) : null
          )}
        </ul>
        <div>
          <h3 className="text-[20px] font-semibold text-[var(--main)] leading-6 mb-4">
            Vehicle details
          </h3>
          <hr className="border-t border-gray-200 mb-4" />
          <div className="flex flex-col gap-2">
            {[
              ["Form", track.form],
              ["Length", track.length],
              ["Width", track.width],
              ["Height", track.height],
              ["Tank", track.tank],
              ["Consumption", track.consumption],
            ].map(([label, value]) => (
              <div key={label} className="flex gap-10 justify-between">
                <span className="text-[16px] font-medium text-[var(--main)] leading-6">
                  {label}
                </span>
                <span className="text-[16px] font-medium text-[var(--main)] leading-6">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-[50%] ">
        <BookingForm />
      </div>
    </div>
  );
}
