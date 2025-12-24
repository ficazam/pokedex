import { create } from "zustand";
import { PokemonList, PokemonSpeciesView, PokemonView } from "../../core/types";
import { client } from "../clientApi";

type LoadState = "idle" | "loading" | "error";

type PokedexState = {
  query: string;
  setQuery: (v: string) => void;

  selectedName: string;
  select: (name: string) => void;

  list: PokemonList[];
  count: number;
  limit: number;
  offset: number;

  listState: LoadState;
  listError: string | null;

  pokemonByName: Record<string, PokemonView>;
  speciesByName: Record<string, PokemonSpeciesView>;
  detailsState: LoadState;
  detailsError: string | null;

  loadList: () => Promise<void>;
  nextPage: () => Promise<void>;
  prevPage: () => Promise<void>;
  loadDetailsForSelected: () => Promise<void>;
};

export const usePokedex = create<PokedexState>((set, get) => ({
  query: "",
  setQuery: (v) => set({ query: v }),

  selectedName: "pikachu",
  select: (name) => set({ selectedName: name }),

  list: [],
  count: 0,
  limit: 20,
  offset: 0,

  listState: "idle",
  listError: null,

  pokemonByName: {},
  speciesByName: {},

  detailsState: "idle",
  detailsError: null,

  loadList: async () => {
    const { limit, offset } = get();
    set({ listState: "loading", listError: null });

    try {
      const response = await client.call("GET /pokemon", {
        query: { limit, offset },
      });

      set({
        list: response.results,
        count: response.count,
        listState: "idle",
      });

      const sel = get().selectedName;
      if (
        !response.results.some((x: any) => x.name === sel) &&
        response.results[0]
      ) {
        set({ selectedName: response.results[0].name });
      }
    } catch (e) {
      set({
        listState: "error",
        listError: e instanceof Error ? e.message : "Unknown error",
      });
    }
  },

  nextPage: async () => {
    const { offset, limit, count } = get();
    const nextOffset = offset + limit;
    if (nextOffset >= count) return;
    set({ offset: nextOffset });
    await get().loadList();
  },

  prevPage: async () => {
    const { offset, limit } = get();
    const prevOffset = Math.max(0, offset - limit);
    if (prevOffset === offset) return;
    set({ offset: prevOffset });
    await get().loadList();
  },

  loadDetailsForSelected: async () => {
    const name = get().selectedName.trim().toLowerCase();
    if (!name) return;

    const hasPokemon = !!get().pokemonByName[name];
    const hasSpecies = !!get().speciesByName[name];
    if (hasPokemon && hasSpecies) return;

    set({ detailsState: "loading", detailsError: null });

    try {
      const [p, s] = await Promise.all([
        hasPokemon
          ? Promise.resolve(get().pokemonByName[name])
          : client.call("GET /pokemon/:nameOrId", {
              params: { nameOrId: name },
            }),
        hasSpecies
          ? Promise.resolve(get().speciesByName[name])
          : client.call("GET /pokemon-species/:nameOrId", {
              params: { nameOrId: name },
            }),
      ]);

      set((st) => ({
        pokemonByName: hasPokemon
          ? st.pokemonByName
          : { ...st.pokemonByName, [name]: p },
        speciesByName: hasSpecies
          ? st.speciesByName
          : { ...st.speciesByName, [name]: s },
        detailsState: "idle",
      }));
    } catch (e) {
      set({
        detailsState: "error",
        detailsError: e instanceof Error ? e.message : "Unknown error",
      });
    }
  },
}));
