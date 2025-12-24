import { createClient, defineContract } from "@ficazam31/contract-api";
import z from "zod";
import {
  PokemonListResponseSchema,
  PokemonSpeciesViewSchema,
  PokemonViewSchema,
} from "../core/types";

export const BASE_URL = "https://pokeapi.co/api/v2";

export const contract = defineContract({
  "GET /pokemon/:nameOrId": {
    auth: "public",
    params: z.object({ nameOrId: z.string().min(1) }),
    response: PokemonViewSchema,
  },
  "GET /pokemon": {
    auth: "public",
    query: z.object({ limit: z.number(), offset: z.number() }),
    response: PokemonListResponseSchema,
  },
  "GET /pokemon-species/:nameOrId": {
    auth: "public",
    params: z.object({ nameOrId: z.string().min(1) }),
    response: PokemonSpeciesViewSchema,
  },
});

export const client = createClient(contract, { baseUrl: BASE_URL });
