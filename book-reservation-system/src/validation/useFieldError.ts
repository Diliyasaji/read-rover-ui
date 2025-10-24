import { useState } from "react";
import type { FieldErrors } from "./bookClientValidators";

export function useFieldErrors<T extends string = string>() {
  const [errors, setErrors] = useState<FieldErrors<T>>({});
  const clear = (key: T) => setErrors(prev => {
    const copy = { ...prev }; delete (copy as any)[key]; return copy;
  });
  const set = (key: T, msg: string) => setErrors(prev => ({ ...prev, [key]: msg }));
  const reset = () => setErrors({});
  return { errors, setErrors, clear, set, reset };
}
