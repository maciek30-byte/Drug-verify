import React from "react";
import { WarningIcon } from "../icons/icons.tsx";

interface AlertProps {
  level: "wysoki" | "średni" | "info";
  children: React.ReactNode;
}

const LEVEL_STYLES = {
  info: "bg-green-100 border-l-4 border-green-500 text-green-700",
  średni: "bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700",
  wysoki: "bg-red-100 border-l-4 border-red-500 text-red-700",
};

export const Alert = ({ level, children }: AlertProps) => {
  return (
    <div className={`${LEVEL_STYLES[level]} p-4 flex gap-3`}>
      <WarningIcon />
      <div className="flex-1">{children}</div>
    </div>
  );
};
