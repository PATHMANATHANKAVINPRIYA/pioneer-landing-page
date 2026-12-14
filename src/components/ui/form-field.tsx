import * as React from "react";
import { cn } from "cn";
import { Label } from "@/components/ui/label";

type FormFieldProps = {
  id: string;
  label: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** Label + control + hint/error, with the ids that assistive tech needs. */
export function FormField({ id, label, required, optional, error, hint, className, children }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)} data-invalid={error ? "true" : undefined}>
      <Label htmlFor={id} className="text-pioneer-heading">
        <span>
          {label}
          {required && (
            <span className="ml-0.5 text-destructive" aria-hidden="true">
              *
            </span>
          )}
          {optional && <span className="ml-1 font-normal text-muted-foreground">(optional)</span>}
        </span>
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="m-0 text-xs font-medium text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="m-0 text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Props to spread on an input so it is linked to its FormField error and optional hint. */
export function fieldA11y(id: string, error?: string, hasHint = false) {
  const describedBy = error ? `${id}-error` : hasHint ? `${id}-hint` : undefined;
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  } as const;
}
