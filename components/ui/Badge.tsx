export default function Badge({
  textContent,
  svg,
}: {
  textContent: string;
  svg: string;
}) {
  return (
    <li className="flex justify-center items-center gap-0.5 bg-[var(--badges)] pt-3 pb-3 pl-4 pr-4 rounded-[100px] w-[max-content]">
      <svg width={20} height={20}>
        <use href={svg}></use>
      </svg>
      <p className="font-medium text-[16px] leading-6 text-[var(--main)] mr-0.5">
        {textContent}
      </p>
    </li>
  );
}
