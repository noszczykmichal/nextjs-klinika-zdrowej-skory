import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface StyledButtonProps extends ComponentProps<typeof Link> {
  children: ReactNode;
  wrapperClasses?: string;
  contentClasses?: string;
}

export default function StyledButton({
  children,
  wrapperClasses = "h-9 max-w-25",
  contentClasses,
  ...props
}: StyledButtonProps) {
  return (
    <Link className={wrapperClasses} {...props}>
      <span
        className={cn(
          "xs:before:w-3.5 border-magenta-100 text-magenta-100 before:bg-magenta-100 hover:bg-magenta-100 active:bg-magenta-100 flex h-full w-full items-center justify-center rounded-(--medium-border-radius) rounded-tr-none rounded-bl-none border bg-transparent transition-all duration-150 before:mr-2.5 before:h-px before:w-2.5 before:transition-all before:duration-150 before:content-[''] hover:cursor-pointer hover:text-white hover:before:bg-white active:text-white active:before:bg-white",
          contentClasses,
        )}
      >
        {children}
      </span>
    </Link>
  );
}
