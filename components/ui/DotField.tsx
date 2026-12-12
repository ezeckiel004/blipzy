import React from "react";

interface DotFieldProps {
  className?: string;
}

export function DotField({ className = "" }: DotFieldProps) {
  return <div className={`pz-dots ${className}`} aria-hidden="true" />;
}
