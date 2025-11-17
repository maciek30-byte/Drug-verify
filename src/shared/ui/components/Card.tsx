import React, { memo, useMemo } from "react";

interface CardProps {
  children: React.ReactNode;
  padding?: boolean;
  className?: string;
}

const CardComponent = ({
  children,
  padding = true,
  className = "",
}: CardProps) => {
  const computedClassName = useMemo(
    () =>
      `bg-white shadow-md rounded-lg overflow-hidden ${padding ? "p-4" : "p-0"} ${className}`,
    [padding, className]
  );

  return <div className={computedClassName}>{children}</div>;
};

export const Card = memo(CardComponent);
