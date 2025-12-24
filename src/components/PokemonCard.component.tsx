import { styles } from "../core/css/styles";
import { cap } from "../core/utils";
import { usePokedex } from "../lib/store/pokedex.store";

export const Card = () => {
  const list = usePokedex((s) => s.list);
  const selectedName = usePokedex((s) => s.selectedName);

  const pokemon = usePokedex((s) => s.pokemonByName[selectedName] ?? null);
  const species = usePokedex((s) => s.speciesByName[selectedName] ?? null);

  const detailsState = usePokedex((s) => s.detailsState);
  const detailsError = usePokedex((s) => s.detailsError);

  const selectedUrl = list.find((x) => x.name === selectedName)?.url;

  const content = (
    <div style={styles.detailBody}>
      {!pokemon ? (
        <div style={styles.emptyState}>Pick a Pokémon from the list.</div>
      ) : (
        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.spriteBox}>
              {pokemon.sprite ? (
                <img
                  src={pokemon.sprite}
                  alt={pokemon.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              ) : (
                <div style={{ opacity: 0.6 }}>Sprite</div>
              )}
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "baseline",
                }}
              >
                <h2 style={styles.h2}>{cap(pokemon.name)}</h2>
                <span style={{ opacity: 0.7 }}>#{pokemon.id}</span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  marginTop: 10,
                }}
              >
                {pokemon.types.map((t) => (
                  <span key={t} style={styles.pill}>
                    {cap(t)}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  marginTop: 10,
                }}
              >
                {species?.color && (
                  <span style={styles.meta}>Color: {cap(species.color)}</span>
                )}
                {species?.habitat && (
                  <span style={styles.meta}>
                    Habitat: {cap(species.habitat)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div style={styles.sectionTitle}>Flavor text</div>
            <p style={styles.flavor}>{species?.flavorText ?? "—"}</p>
          </div>

          <div style={{ marginTop: 14 }}>
            <div style={styles.sectionTitle}>Debug (placeholder)</div>
            <pre style={styles.pre}>
              {JSON.stringify(
                {
                  selectedName,
                  selectedUrl,
                },
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}
    </div>
  );

  switch (detailsState) {
    case "loading":
      return (
        <div style={styles.detailBody}>
          <div style={styles.emptyState}>Loading…</div>
        </div>
      );
    case "error":
      return (
        <div style={styles.detailBody}>
          <div style={styles.emptyState}>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>
                Couldn’t load details
              </div>
              <div style={{ opacity: 0.8 }}>
                {detailsError ?? "Something happened."}
              </div>
            </div>
          </div>
        </div>
      );
    case "idle":
      return content;
  }
};
