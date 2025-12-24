import z from "zod";

export const PokemonResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  sprites: z.object({
    front_default: z.string().nullable(),
  }),
  types: z.array(
    z.object({
      slot: z.number(),
      type: z.object({
        name: z.string(),
      }),
    })
  ),
});

export const PokemonViewSchema = PokemonResponseSchema.transform((p) => ({
  id: p.id,
  name: p.name,
  sprite: p.sprites.front_default,
  types: p.types
    .slice()
    .sort((a, b) => a.slot - b.slot)
    .map((t) => t.type.name),
}));

export type PokemonView = z.infer<typeof PokemonViewSchema>;
