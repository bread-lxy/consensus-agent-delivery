import type { HTMLAttributes } from "react";
import { cn } from "./cn";

export function Separator({
  className,
  orientation = "horizontal",
  ...props
}: HTMLAttributes<HTMLHRElement> & {
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <hr
      aria-orientation={orientation}
      data-orientation={orientation}
      className={cn("ui-separator", className)}
      {...props}
    />
  );
}
