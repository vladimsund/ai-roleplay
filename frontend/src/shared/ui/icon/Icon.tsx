import styles from "./Icon.module.css";

interface IconProps {
  src: string;
  alt: string;
  onClick?: () => void;
  className?: string;
}

export function Icon({ src, alt, onClick, className }: IconProps) {
  return (
    <button className={styles.icon} onClick={onClick}>
      <img src={src} alt={alt} className={className} />
    </button>
  );
}
