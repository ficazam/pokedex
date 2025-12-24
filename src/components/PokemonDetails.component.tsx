import { styles } from "../core/css/styles";
import { Card } from "./PokemonCard.component";

export const Details = () => {
  return (
    <section style={styles.right}>
      <div style={styles.panelHeader}>
        <span style={styles.panelTitle}>Details</span>

        <div style={{ display: "flex", gap: 8 }}>
          <button style={styles.smallBtn} disabled>
            Random
          </button>
          <button style={styles.smallBtn} disabled>
            Refresh
          </button>
        </div>
      </div>

      <Card />
    </section>
  );
};
