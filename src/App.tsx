import { styles } from "./core/css/styles";
import { Details, Header, List } from "./components";
import { useEffect } from "react";
import { usePokedex } from "./lib/store/pokedex.store";

export default function App() {
  const loadList = usePokedex((s) => s.loadList);
  const loadDetailsForSelected = usePokedex((s) => s.loadDetailsForSelected);
  const selectedName = usePokedex((s) => s.selectedName);

  useEffect(() => {
    console.log("App mounted -> loadList()");
    void loadList();
  }, [loadList]);

  useEffect(() => {
    console.log("selectedName changed:", selectedName);
    if (!selectedName) return;
    void loadDetailsForSelected();
  }, [selectedName, loadDetailsForSelected]);

  return (
    <main style={styles.page}>
      <Header />

      <section style={styles.content}>
        <List />

        <Details />
      </section>
    </main>
  );
}
