interface FilterCardProps {
  svg: string;
  textContent: string;
  isActive: boolean;
  onClick: () => void;
}

export default function FilterCard({
  svg,
  textContent,
  isActive,
  onClick,
}: FilterCardProps) {
  return (
    <li
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-2 border rounded-[12px] w-[112px] h-[96px] cursor-pointer transition 
      ${
        isActive
          ? "border-[var(--button)] bg-[var(--button-light)]"
          : "border-[var(--gray-light)] hover:border-[var(--button)]"
      }`}
    >
      <div className="flex flex-col items-center justify-center">
        <svg width={32} height={32}>
          <use href={svg}></use>
        </svg>
        <p className="self-center font-medium text-[16px] leading-6 tracking-[-0.01em] text-[var(--main)] text-center">
          {textContent}
        </p>
      </div>
    </li>
  );
}
