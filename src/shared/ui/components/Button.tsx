import { memo, useMemo, type ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "danger";
  children?: ReactNode;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
}

const ButtonComponent = ({
  variant = "primary",
  children,
  onClick,
  className = "",
  icon,
}: ButtonProps) => {
  const baseStyles =
    "py-2 px-4 rounded-md font-semibold transition-colors duration-150 flex items-center justify-center gap-2";

  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  const computedClassName = useMemo(
    () => `${baseStyles} ${variantStyles[variant]} ${className}`,
    [variantStyles, variant, className],
  );

  return (
    <button onClick={onClick} className={computedClassName}>
      {icon && <span className="flex items-center">{icon}</span>}
      {children}
    </button>
  );
};

export const Button = memo(ButtonComponent);
