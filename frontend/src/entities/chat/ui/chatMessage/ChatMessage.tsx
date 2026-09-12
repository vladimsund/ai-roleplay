import styles from "./ChatMessage.module.css";

interface ChatMessageProps {
  question: string;
  answer: string;
}

export function ChatMessage({ question, answer }: ChatMessageProps) {
  return (
    <div className={styles.container}>
      {question}
      {answer}
    </div>
  );
}
