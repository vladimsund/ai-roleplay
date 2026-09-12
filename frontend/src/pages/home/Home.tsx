import { CharacterCard, useCharacter } from "@/entities";
import { AddCharacterModal } from "@/features";

import styles from "./Home.module.css";

export function Home() {
  const { characters, addCharacter } = useCharacter();

  return (
    <div className={styles.container}>
      <div className={styles.characters}>
        {characters.map((ch) => (
          <CharacterCard key={ch.id} id={ch.id} name={ch.name} />
        ))}
        <AddCharacterModal onSave={addCharacter} />
      </div>
    </div>
  );
}
