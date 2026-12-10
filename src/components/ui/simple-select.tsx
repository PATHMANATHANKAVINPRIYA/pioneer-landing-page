"use client";

import { cn } from "cn";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type SimpleSelectProps = {
  id: string;
  name: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  error?: string;
  className?: string;
};

/** shadcn Select for a plain list of string options, wired for form errors. */
export function SimpleSelect({
  id,
  name,
  value,
  onValueChange,
  options,
  placeholder = "Select an option",
  error,
  className,
}: SimpleSelectProps) {
  return (
    <Select name={name} value={value || null} onValueChange={(next) => onValueChange(next ? String(next) : "")}>
      <SelectTrigger
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("h-10 w-full bg-background", className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
