import React from "react";

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function Input({ value, onChange, className }: InputProps) {
  return <input className={className} value={value} onChange={onChange} />;
}
