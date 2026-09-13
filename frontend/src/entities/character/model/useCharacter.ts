import { useState } from "react";

interface Character {
  id: number;
  name: string;
  prompt: string;
}

let globalCharacters: Character[] = [];

export function useCharacter() {
  const [characters, setCharacters] = useState<Character[]>(globalCharacters);

  function addCharacter(name: string, prompt: string) {
    const nextId =
      globalCharacters.length > 0
        ? globalCharacters[globalCharacters.length - 1].id + 1
        : 1;

    globalCharacters = [...globalCharacters, { id: nextId, name, prompt }];

    setCharacters(globalCharacters);
  }

  return {
    characters,
    addCharacter,
  };
}
