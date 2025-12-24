import { useMemo } from "react";
import { styles } from "../core/css/styles";
import { usePokedex } from "../lib/store/pokedex.store";

export const List = () => {
  const query = usePokedex((s) => s.query);
  const list = usePokedex((s) => s.list);
  const selectedName = usePokedex((s) => s.selectedName);
  const select = usePokedex((s) => s.select);
  const listState = usePokedex((s) => s.listState);
  const listError = usePokedex((s) => s.listError);

  const offset = usePokedex((s) => s.offset);
  const limit = usePokedex((s) => s.limit);
  const count = usePokedex((s) => s.count);
  const prevPage = usePokedex((s) => s.prevPage);
  const nextPage = usePokedex((s) => s.nextPage);

  const canPrev = offset > 0;
  const canNext = offset + limit < count;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) => p.name.includes(q));
  }, [list, query]);

  const content = (
    <aside style={styles.left}>
      <div style={styles.panelHeader}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={styles.panelTitle}>Pokémon</span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            style={{
              ...styles.smallBtn,
              cursor: canPrev ? "pointer" : "not-allowed",
              opacity: canPrev ? 1 : 0.6,
            }}
            disabled={!canPrev || listState === "loading"}
            onClick={() => void prevPage()}
          >
            Prev
          </button>

          <button
            style={{
              ...styles.smallBtn,
              cursor: canNext ? "pointer" : "not-allowed",
              opacity: canNext ? 1 : 0.6,
            }}
            disabled={!canNext || listState === "loading"}
            onClick={() => void nextPage()}
          >
            Next
          </button>
        </div>
      </div>

      <div style={styles.list}>
        {filtered.map((p) => {
          const active = selectedName === p.name;

          return (
            <button
              key={p.name}
              onClick={() => select(p.name)}
              style={{
                ...styles.listItem,
                ...(active ? styles.listItemActive : null),
              }}
            >
              <span style={{ textTransform: "capitalize" }}>{p.name}</span>
              <span style={{ opacity: 0.6, fontSize: 12 }}>
                {active ? "Selected" : ""}
              </span>
            </button>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ padding: 12, opacity: 0.7 }}>
            {query.trim() ? "No matches." : "No Pokémon loaded."}
          </div>
        )}
      </div>
    </aside>
  );

  switch (listState) {
    case "loading":
      return <span style={{ fontSize: 12, opacity: 0.7 }}>Loading…</span>;
    case "error":
      return (
        <span style={{ fontSize: 12, opacity: 0.85 }}>
          <span style={{ fontWeight: 700 }}>Error:</span>{" "}
          {listError ?? "Couldn’t load list."}
        </span>
      );
    case "idle":
      return content;
  }
};
