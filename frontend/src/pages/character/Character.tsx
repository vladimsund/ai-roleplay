import { useState } from "react";

import { Button, Input } from "@/shared";
import { ChatMessage, generateLLMResponse } from "@/entities";

import styles from "./Character.module.css";

interface ChatMessage {
  id: number;
  question: string;
  answer: string;
}

export function Character() {
  const [questionAnswer, setQuestionAnswer] = useState<ChatMessage[]>([]);

  const [question, setQuestion] = useState("");

  function handleSetMessage(e: React.ChangeEvent<HTMLInputElement>) {
    setQuestion(e.target.value);
  }

  async function handleClick() {
    const answer = await generateLLMResponse(question);

    setQuestionAnswer((prev) => {
      const nextId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;

      return [...prev, { id: nextId, question, answer }];
    });

    setQuestion("");
  }

  return (
    <div>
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
