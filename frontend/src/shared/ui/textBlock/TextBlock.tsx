import clsx from "clsx";

import styles from "./TextBlock.module.css";

interface CharacterItem {
  name: string;
  isWhite: boolean;
  onClick?: () => void;
}

export function TextBlock({ name, isWhite, onClick }: CharacterItem) {
  return (
    <div
      className={clsx(styles.container, isWhite ? styles.white : styles.black)}
      onClick={onClick}
    >
      {name}
    </div>
  );
}
