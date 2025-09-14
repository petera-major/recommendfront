import React from "react";
import { cn } from "../ui/utils";

export function Separator({ className = "", ...props }) {
  return (
    <hr
      className={cn("border-t border-gray-200", className)}
      {...props}
    />
  );
}
