import Link from "next/link";

export default function Header() {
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
        <li className="body-text main-animation">
          <Link href={"/"}>Home</Link>
        </li>
        <li className="body-text main-animation">
          <Link href={"/catalog"}>Catalog</Link>
        </li>
      </nav>
    </header>
  );
}
