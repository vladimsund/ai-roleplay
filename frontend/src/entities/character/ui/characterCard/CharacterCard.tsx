import { Link } from "react-router-dom";

import { TextBlock, ROUTES } from "@/shared";

interface CharacterCardProps {
  id: number;
  name: string;
}

export function CharacterCard({ id, name }: CharacterCardProps) {
  return (
    <Link to={ROUTES.CHARACTER.replace(":id", `${id}`)}>
      <TextBlock name={name} isWhite={false} />
    </Link>
  );
}
