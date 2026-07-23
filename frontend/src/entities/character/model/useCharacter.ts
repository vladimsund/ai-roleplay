import { useState } from "react";

export function useCharacter() {
  const [characters, setCharacters] = useState<string[]>([]);

  function addCharacter(name: string, prompt: string) {
    setCharacters((prev) => [...prev, name]);
  }

  return {
    characters,
    addCharacter,
  };
}
