import React from "react";
import clsx from "clsx";
import { useCharacterCounter } from "../common/useCharacterCounter";

interface CharacterCountProps {
  value: string | undefined;
  max: number;
  warnAt?: number;
  className?: string;
  "aria-hidden"?: boolean;
}

const CharacterCounter: React.FC<CharacterCountProps> = ({
  value,
  max,
  warnAt = 0.9,
  className,
  ...rest
}) => {
  const { used, nearLimit, atLimit } = useCharacterCounter(value, max, warnAt);

  return (
    <span
      className={clsx(
        "descCounter",
        nearLimit && !atLimit && "warn",
        atLimit && "error",
        className
      )}
      aria-hidden="true"
      {...rest}
    >
      {used} / {max}
    </span>
  );
};

export default CharacterCounter;
