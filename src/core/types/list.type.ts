import z from "zod";

export const PokemonListSchema = z.object({
  name: z.string(),
  url: z.url(),
});

export const PokemonListResponseSchema = z.object({
  results: z.array(PokemonListSchema),
  count: z.number(),
});

export type PokemonListResponse = z.infer<typeof PokemonListResponseSchema>;
export type PokemonList = z.infer<typeof PokemonListSchema>;
