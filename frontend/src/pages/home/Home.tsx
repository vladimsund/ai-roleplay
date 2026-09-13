import { CharacterCard, useCharacter } from "@/entities";
import { AddCharacterModal } from "@/features";

import styles from "./Home.module.css";

export function Home() {
  const { characters, addCharacter } = useCharacter();

  function handleAddCharacter(name: string, prompt: string) {
    addCharacter(name, prompt);
  }

  return (
    <div className={styles.container}>
      <div className={styles.characters}>
        {characters.map((ch) => (
          <CharacterCard key={ch.id} id={ch.id} name={ch.name} />
        ))}
        <AddCharacterModal onSave={handleAddCharacter} />
      </div>
    </div>
  );
}
