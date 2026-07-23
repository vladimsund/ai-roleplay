import { Link } from "react-router-dom";

import { TextBlock, ROUTES } from "@/shared";

interface CharacterCardProps {
  name: string;
}

export function CharacterCard({ name }: CharacterCardProps) {
  return (
    <Link to={ROUTES.CHARACTER.replace(":id", name)}>
      <TextBlock name={name} isWhite={false} />
    </Link>
  );
}
