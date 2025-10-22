import { ReactNode } from "react";

// boton reutilizable
interface ButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export function Button({
  children,
  className,
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "rounded-md font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 hover:cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
