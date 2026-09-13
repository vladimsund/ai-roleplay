import React, { useState } from "react";

import { Button, Text, Input } from "@/shared";

import styles from "./CharacterFormModal.module.css";

interface CharacterFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, propmpt: string) => void;
}

export function CharacterFormModal({
  isOpen,
  onClose,
  onSave,
}: CharacterFormModalProps) {
  const [nameCharacter, setNameCharacter] = useState("");
  const [textPrompt, setTextPrompt] = useState("");

  function handleSetNameCharacter(e: React.ChangeEvent<HTMLInputElement>) {
    setNameCharacter(e.target.value);
  }

  function handleSetTextPrompt(e: React.ChangeEvent<HTMLInputElement>) {
    setTextPrompt(e.target.value);
  }

  function handleSave() {
    onSave(nameCharacter, textPrompt);
    clearForm();
  }

  function handleClose() {
    onClose();
    clearForm();
  }

  function clearForm() {
    setNameCharacter("");
    setTextPrompt("");
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.titles}>
            <Text
              text="Введите название персонажа"
              className={styles.nameCharacter}
            />
            <Button
              text="Отмена"
              onClick={handleClose}
              className={styles.cancel}
            />
          </div>
          <Input
            value={nameCharacter}
            onChange={handleSetNameCharacter}
            className={styles.inputCharacter}
          />
        </div>
        <div className={styles.bottom}>
          <Text text="Введите описание" className={styles.namePrompt} />
          <Input
            className={styles.inputPrompt}
            value={textPrompt}
            onChange={handleSetTextPrompt}
          />
          <Button
            text="Сохранить"
            onClick={handleSave}
            className={styles.save}
          />
        </div>
      </div>
    </div>
  );
}
