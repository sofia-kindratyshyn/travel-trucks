import Image from "next/image";
import Button from "../components/ui/Button";

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="relative h-screen overflow-hidden">
        <Image
          src="/Picture.png"
          alt="Camping car"
          fill
          style={{ objectFit: "cover" }}
          className="-z-10 absolute inset-0"
          priority
        />

        <main className="relative z-10 pl-16 w-full h-full flex flex-col justify-center">
          <div>
            <h1 className="font-semibold text-5xl leading-8 text-[var(--inputs)] mb-4">
              Campers of your dreams
            </h1>
            <p className="font-semibold text-2xl leading-8 text-[var(--inputs)] mb-14">
              You can find everything you want in our catalog
            </p>
            <Button textContent="View Now" linkHref="/catalog" />
          </div>
        </main>
      </div>
    </div>
  );
}
