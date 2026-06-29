import { API_URL } from "./url";

export const getSpells = async () => {
  try {
    const response = await fetch(`${API_URL}/spells`);
    const data = await response.json();

    return data;
  } catch (e) {
    console.error(e);
  }
};
