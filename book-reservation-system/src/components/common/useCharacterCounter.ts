import { useMemo } from "react";

export function useCharacterCounter(
  value: string | undefined,
  max: number,
  warnAt = 0.9
) {
  const count = value ?? "";
  return useMemo(() => {
    const used = count.length;
    const nearLimit = used >= max * warnAt && used < max;
    const atLimit = used >= max;
    return {
      used,
      nearLimit,
      atLimit,
    };
  }, [count, max, warnAt]);
}
