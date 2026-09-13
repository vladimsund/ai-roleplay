import { useState } from "react";
import { useParams } from "react-router-dom";

import { Button, Input } from "@/shared";
import { ChatMessage, useCharacter, generateLLMResponse } from "@/entities";

import styles from "./Character.module.css";

interface ChatMessage {
  id: number;
  question: string;
  answer: string;
}

export function Character() {
  const [questionAnswer, setQuestionAnswer] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");

  const { id } = useParams<{ id: string }>();
  const { characters } = useCharacter();
  const character = characters.find((ch) => ch.id === Number(id));

  function handleSetMessage(e: React.ChangeEvent<HTMLInputElement>) {
    setQuestion(e.target.value);
  }

  function makePrompt(question: string): string {
    return `
        Ты персонаж ${character?.name}
        с таким описанием ${character?.prompt}
        ответь на вопрос ${question}
    `;
  }

  async function handleClick() {
    const answer = await generateLLMResponse(makePrompt(question));

    setQuestionAnswer((prev) => {
      const nextId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;

      return [...prev, { id: nextId, question, answer }];
    });

    setQuestion("");
  }

  return (
    <div>
      <div>{character?.name}</div>
      {questionAnswer.map((item) => (
        <ChatMessage
          answer={item.answer}
          question={item.question}
          key={item.id}
        />
      ))}
      <div className={styles.inputContainer}>
        <Input
          value={question}
          onChange={handleSetMessage}
          className={styles.textInput}
        />
        <Button text=">>" onClick={handleClick} className={styles.button} />
      </div>
    </div>
  );
}
