import { Link } from "react-router-dom";

import { Icon } from "@/shared";
import { home } from "@/shared/assets";

import styles from "./Header.module.css";

export function Header() {
  return (
    <Link to={"/"} className={styles.container}>
      <Icon src={home} alt="Лого" className={styles.image} />
    </Link>
  );
}
