import { styles } from "../core/css/styles";
import { usePokedex } from "../lib/store/pokedex.store";

export const Header = () => {
  const { query, setQuery } = usePokedex();

  return (
    <header style={styles.header}>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <h1 style={styles.h1}>Mini Pokédex</h1>
        <span style={styles.sub}>
          List → click → details
        </span>
      </div>

      <div style={styles.searchWrap}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter loaded list… (e.g. char)"
          style={styles.search}
        />
      </div>
    </header>
  );
};
