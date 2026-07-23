interface TextProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export function Text({ text, onClick, className }: TextProps) {
  return (
    <span className={className} onClick={onClick}>
      {text}
    </span>
  );
}
