import Link from "next/link";

export default function Button({
  textContent,
  linkHref,
}: {
  textContent: string;
  linkHref: string;
}) {
  return (
    <Link
      href={linkHref}
      className={
        "inline-flex justify-center bg-[var(--button)] hover:bg-[var(--button-hover)] text-[16px] text-white font-[500] w-[166px] pt-4 pb-4 rounded-[200px] tracking-[-0.01em] main-animation"
      }
    >
      {textContent}
    </Link>
  );
}
