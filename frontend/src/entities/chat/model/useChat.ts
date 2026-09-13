import { useState } from "react";

import type { Chat } from "./types";

let globalChat: Chat[] = [];

export function useChat() {
  const [chat, setChat] = useState<Chat[]>(globalChat);

  function addChat(question: string, answer: string, characterId: number) {
    const nextId =
      globalChat.length > 0 ? globalChat[globalChat.length - 1].id + 1 : 1;

    globalChat = [...globalChat, { id: nextId, question, answer, characterId }];

    setChat(globalChat);
  }

  return {
    chat,
    addChat,
  };
}
