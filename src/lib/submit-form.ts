import type { z } from "zod";
import { getFieldErrors, type FieldErrors } from "@/lib/validations";

export type SubmitResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors: FieldErrors };

/**
 * Validate `values` with `schema` in the browser first, then POST them as JSON.
 * Field errors from either side come back keyed by field name.
 */
export async function validateAndSubmit<S extends z.ZodType>(
  schema: S,
  values: unknown,
  endpoint: string,
  fallbackMessage: string
): Promise<SubmitResult> {
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors = getFieldErrors(parsed.error);
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
      fieldErrors?: FieldErrors;
    };
    if (!response.ok || !data.ok) {
      return { ok: false, message: data.error || fallbackMessage, fieldErrors: data.fieldErrors ?? {} };
    }
    return { ok: true };
  } catch {
    return { ok: false, message: fallbackMessage, fieldErrors: {} };
  }
}

/** Move keyboard focus to the first invalid field so screen-reader users hear the error. */
export function focusFirstError(form: HTMLFormElement | null, fieldErrors: FieldErrors, idPrefix = "") {
  const first = Object.keys(fieldErrors)[0];
  if (!form || !first) return;
  const el =
    form.querySelector<HTMLElement>(`#${CSS.escape(idPrefix + first)}`) ??
    form.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]:not([type="hidden"])`);
  el?.focus();
}
