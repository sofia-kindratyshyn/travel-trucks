import axios from "axios";
export async function getCampers() {
  const res = await axios.get("http://localhost:3000/api/catalog");
  return res.data.items;
}

export async function getCampersById(id: string) {
  const res = await axios.get("http://localhost:3000/api/catalog/" + id);
  return res.data;
}
