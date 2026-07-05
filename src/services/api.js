const BASE_URL = "https://demohotelsapi.pythonanywhere.com";

export const PAGE_SIZE = 30;

export const getHotels = async (current) => {
  const response = await fetch(
    `${BASE_URL}/hotels?limit=${PAGE_SIZE}&skip=${PAGE_SIZE * current}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch hotels");
  }

  return await response.json();
};