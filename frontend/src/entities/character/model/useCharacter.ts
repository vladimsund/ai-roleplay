import { Character } from "@/pages";
import { useState } from "react";

interface Character {
  id: number;
  name: string;
  prompt: string;
}

export function useCharacter() {
  const [characters, setCharacters] = useState<Character[]>([]);

  function addCharacter(name: string, prompt: string) {
    setCharacters((prev) => {
      const nextId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;

      return [...prev, { id: nextId, name, prompt }];
    });
  }

  return {
    characters,
    addCharacter,
  };
}
