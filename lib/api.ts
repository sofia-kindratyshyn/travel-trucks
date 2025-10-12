import axios from "axios";
export async function getCampers({
  page = 1,
  searchQuery,
}: {
  page: number;
  searchQuery?: string;
}) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/catalog?limit=4&page=${page}${
      searchQuery ? `&${searchQuery}` : ""
    }`
  );
  return res.data.items;
}

export async function getCampersById(id: string) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/catalog/${id}`
  );
  return res.data;
}
