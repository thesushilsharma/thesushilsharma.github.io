"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Check, Circle, X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const Timeline = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-4", className)} {...props} />
));
Timeline.displayName = "Timeline";

const TimelineItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative flex gap-6 pb-8 last:pb-0", className)}
    {...props}
  />
));
TimelineItem.displayName = "TimelineItem";

const TimelineConnector = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "absolute left-[19px] top-8 -bottom-2 w-px bg-border",
      className,
    )}
    {...props}
  />
));
TimelineConnector.displayName = "TimelineConnector";

const timelineIconVariants = cva(
  "relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 bg-background shadow-sm transition-colors duration-200 ease-[var(--ease-out)]",
  {
    variants: {
      status: {
        default: "border-primary text-primary",
        completed: "border-primary bg-primary text-primary-foreground",
        "in-progress": "border-chart-3 text-chart-3",
        pending: "border-muted-foreground/50 text-muted-foreground",
        error: "border-destructive text-destructive",
      },
    },
    defaultVariants: {
      status: "default",
    },
  },
);

interface TimelineIconProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof timelineIconVariants> {
  icon?: React.ElementType;
}

const TimelineIcon = React.forwardRef<HTMLDivElement, TimelineIconProps>(
  ({ className, status, icon: Icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(timelineIconVariants({ status }), className)}
        {...props}
      >
        {children ? (
          children
        ) : Icon ? (
          <Icon className="size-5" aria-hidden="true" />
        ) : status === "completed" ? (
          <Check className="size-5" aria-hidden="true" />
        ) : status === "error" ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Circle className="size-4 fill-current" aria-hidden="true" />
        )}
      </div>
    );
  },
);
TimelineIcon.displayName = "TimelineIcon";

const TimelineContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex-1 pt-1.5", className)} {...props} />
));
TimelineContent.displayName = "TimelineContent";

const TimelineHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mb-2 flex items-center justify-between gap-4", className)}
    {...props}
  />
));
TimelineHeader.displayName = "TimelineHeader";

const TimelineTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "min-w-0 break-words font-semibold leading-snug tracking-tight",
      className,
    )}
    {...props}
  />
));
TimelineTitle.displayName = "TimelineTitle";

const TimelineDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
TimelineDescription.displayName = "TimelineDescription";

const TimelineTime = React.forwardRef<
  HTMLTimeElement,
  React.HTMLAttributes<HTMLTimeElement>
>(({ className, ...props }, ref) => (
  <time
    ref={ref}
    className={cn(
      "shrink-0 font-mono text-sm tabular-nums text-muted-foreground",
      className,
    )}
    {...props}
  />
));
TimelineTime.displayName = "TimelineTime";

export {
  Timeline,
  TimelineItem,
  TimelineConnector,
  TimelineIcon,
  TimelineContent,
  TimelineHeader,
  TimelineTitle,
  TimelineDescription,
  TimelineTime,
};
