import z from "zod";

export const PokemonSpeciesResponseSchema = z.object({
  name: z.string(),

  color: z.object({
    name: z.string(),
  }),

  habitat: z
    .object({
      name: z.string(),
    })
    .nullable(),

  flavor_text_entries: z.array(
    z.object({
      flavor_text: z.string(),
      language: z.object({
        name: z.string(),
      }),
      version: z.object({
        name: z.string(),
      }),
    })
  ),
});

export const PokemonSpeciesViewSchema = PokemonSpeciesResponseSchema.transform(
  (s) => {
    const englishEntry = s.flavor_text_entries.find(
      (e) => e.language.name === "en"
    );

    return {
      name: s.name,
      color: s.color.name,
      habitat: s.habitat?.name ?? null,
      flavorText: englishEntry
        ? englishEntry.flavor_text.replace(/\f|\n/g, " ")
        : null,
    };
  }
);

export type PokemonSpeciesView = z.infer<typeof PokemonSpeciesViewSchema>;
