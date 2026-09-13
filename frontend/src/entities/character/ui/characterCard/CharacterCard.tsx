import { Link } from "react-router-dom";

import { TextBlock, ROUTES } from "@/shared";

interface CharacterCardProps {
  id?: number;
  name: string;
  className?: string;
}

export function CharacterCard({ id, name, className }: CharacterCardProps) {
  if (id === undefined) {
    return (
      <span className={className}>
        <TextBlock name={name} isWhite={false} />;
      </span>
    );
  }

  return (
    <Link to={ROUTES.CHARACTER.replace(":id", `${id}`)} className={className}>
      <TextBlock name={name} isWhite={false} />
    </Link>
  );
}
