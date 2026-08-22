import { cva, type VariantProps } from "class-variance-authority";
import React from "react";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "pointer-events-none absolute z-50 w-max max-w-56 rounded-md border border-(--border-color) bg-(--card-bg) px-3 py-1.5 text-xs font-medium text-(--text-color) opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100",
  {
    variants: {
      side: {
        top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
        right: "left-full top-1/2 ml-2 -translate-y-1/2",
        bottom: "left-1/2 top-full mt-2 -translate-x-1/2",
        left: "right-full top-1/2 mr-2 -translate-y-1/2",
      },
    },
    defaultVariants: {
      side: "top",
    },
  }
);

interface TooltipProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
}

const Tooltip = React.forwardRef<HTMLSpanElement, TooltipProps>(
  ({ children, content, side, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn("group relative inline-flex", className)}
        {...props}
      >
        {children}
        <span role="tooltip" className={tooltipVariants({ side })}>
          {content}
        </span>
      </span>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };
