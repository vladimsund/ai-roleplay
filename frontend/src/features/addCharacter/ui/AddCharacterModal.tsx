import { useState } from "react";

import { TextBlock } from "@/shared";
import { CharacterFormModal } from "./CharacterFormModal";

interface AddCharacterModalProps {
  onSave: (name: string, prompt: string) => void;
}

export function AddCharacterModal({ onSave }: AddCharacterModalProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  function handleSave(name: string, prompt: string) {
    onSave(name, prompt);
    handleCloseModal();
  }

  return (
    <div>
      <TextBlock
        name="Добавить персонажа +"
        isWhite={true}
        onClick={handleOpenModal}
      />
      <CharacterFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
      />
    </div>
  );
}
