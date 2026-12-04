import type { Rocket, RocketApiResponse } from "@/types/rocket";

const API_URL = "https://lldev.thespacedevs.com/2.2.0/config/launcher/";

export async function getRockets(): Promise<Rocket[]> {
  const response = await fetch(
    `${API_URL}?manufacturer__name=SpaceX&mode=detailed&limit=20`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch rocket data");
  }

  const data: RocketApiResponse = await response.json();

  return data.results;
}

export async function getRocketDetail(id: number): Promise<Rocket> {
  const response = await fetch(`${API_URL}${id}/`);

  if (!response.ok) {
    throw new Error("Failed to fetch rocket detail");
  }

  return response.json();
}
