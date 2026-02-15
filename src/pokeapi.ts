import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache = new Cache(60_000);

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url =
      pageURL ??
      `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;

    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch locations");

    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(name: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${name}`;

    const cached = this.cache.get<Location>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Location not found");

    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${name}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Pokemon not found");

    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }
}

