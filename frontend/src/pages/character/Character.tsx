import { useState } from "react";
import { useParams } from "react-router-dom";

import { Button, Input } from "@/shared";
import {
  ChatMessage,
  CharacterCard,
  useCharacter,
  useChat,
  generateLLMResponse,
} from "@/entities";

import styles from "./Character.module.css";

export function Character() {
  const [question, setQuestion] = useState("");

  const { id } = useParams<{ id: string }>();
  const { characters } = useCharacter();
  const character = characters.find((ch) => ch.id === Number(id));

  const { chat, addChat } = useChat();

  const messagesCharacter =
    chat.filter((ch) => ch.characterId === character?.id) ?? [];

  const [isLoadingAnswer, setIsLoadingAnswer] = useState(false);

  function handleSetMessage(e: React.ChangeEvent<HTMLInputElement>) {
    setQuestion(e.target.value);
  }

  function makePrompt(question: string): string {
    return `
        Ты персонаж ${character?.name}
        с таким описанием ${character?.prompt}
        ответь на вопрос пользователя ${question}
    `;
  }

  async function handleClick() {
    setIsLoadingAnswer(true);

    const answer = await generateLLMResponse(makePrompt(question));
    addChat(question, answer, character!.id);
    setQuestion("");

    setIsLoadingAnswer(false);
  }

  return (
    <div>
      <div className={styles.messages}>
        <CharacterCard name={character!.name} />
        {messagesCharacter.map((item) => (
          <ChatMessage
            answer={item.answer}
            question={item.question}
            key={item.id}
          />
        ))}
      </div>
      <div className={styles.inputContainer}>
        <Input
          value={question}
          onChange={handleSetMessage}
          className={styles.textInput}
        />
        <Button
          text={isLoadingAnswer ? "..." : ">>"}
          onClick={handleClick}
          className={styles.button}
          disabled={isLoadingAnswer}
        />
      </div>
    </div>
  );
}
