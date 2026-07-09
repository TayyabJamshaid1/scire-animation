import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div className={`w-[66%] max-w-[1400px] mx-auto ${className}`}>
      {children}
    </div>
  );
}