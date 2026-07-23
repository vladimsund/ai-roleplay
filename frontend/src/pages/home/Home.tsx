import { CharacterCard, useCharacter } from "@/entities";
import { AddCharacterModal } from "@/features";

import styles from "./Home.module.css";

export function Home() {
  const { characters, addCharacter } = useCharacter();

  return (
    <div className={styles.container}>
      <div className={styles.characters}>
        {characters.map((name) => (
          <CharacterCard key={name} name={name} />
        ))}
        <AddCharacterModal onSave={addCharacter} />
      </div>
    </div>
  );
}
