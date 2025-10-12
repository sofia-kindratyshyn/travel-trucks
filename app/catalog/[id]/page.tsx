import CatalogDetailsClient from "./CatalogDetailsClient";

export default async function CatalogDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <main className="pl-16 pr-16 pb-14 pt-12">
      <CatalogDetailsClient id={id} />
    </main>
  );
}
