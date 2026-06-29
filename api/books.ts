import { book } from "@/types/book.type";
import { API_URL } from "./url";

export const getBooks = async () => {
  try {
    const response = await fetch(`${API_URL}/books`);
    const data: book[] = await response.json();

    return data;
  } catch (e) {
    console.error(e);
  }
};
