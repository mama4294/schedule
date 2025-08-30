import * as React from "react";
import { TextField } from "@fluentui/react";

interface SearchProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Search({ value, onChange }: SearchProps) {
  return (
    <TextField
      label="Search Equipment or Group"
      value={value}
      onChange={(_, newValue) =>
        onChange({
          target: { value: newValue || "" },
        } as React.ChangeEvent<HTMLInputElement>)
      }
      underlined
      styles={{ root: { maxWidth: 400 } }}
      placeholder="Type to filter..."
    />
  );
}
