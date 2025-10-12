"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="relative flex items-center bg-[var(--inputs)] justify-between pt-6 pb-6 pl-16 pr-16">
      <div>
        <Link href={"/"}>
          <svg width={136} height={15}>
            <use href="/sprite.svg#icon-logo"></use>
          </svg>
        </Link>
      </div>
      <nav className="absolute left-1/2 -translate-x-1/2 flex gap-8 list-none">
        <li>
          <Link
            className={`body-text main-animation text-[var(--button)] ${
              pathname == "/"
                ? "text-[var(--button)]"
                : "text-[var(--main)] hover:text-[var(--button)]"
            }`}
            href="/"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            className={`body-text main-animation ${
              pathname.includes("catalog")
                ? "text-[var(--button)]"
                : "text-[var(--main)] hover:text-[var(--button)]"
            }`}
            href="/catalog"
          >
            Catalog
          </Link>
        </li>
      </nav>
    </header>
  );
}
