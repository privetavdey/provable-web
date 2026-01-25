"use client";

import cx from "classix";
import ArrowRight from "./ArrowRight";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

export default function LinkGridItem({
  label,
  href,
  description,
  icon,
  variant = "horizontal",
}: {
  label: string;
  href: string;
  description: string;
  icon: string;
  variant: "vertical" | "horizontal";
}) {
  const iconSrc = `/icons/${icon}.svg`;

  const { ref } = useAnimateAlpha({
    animation: {
      duration: 1.2,
      ease: "power2.out",
      delay: 0.1,
    },
    intersection: {
      threshold: 0.1,
      triggerOnce: false,
    },
    stagger: {
      enabled: true,
      groupThreshold: 500,
      staggerAmount: 0.08,
    },
  });

  return (
    <li
      ref={ref as any}
      className={cx(
        "group cursor-pointer  duration-200 ease-quad-out group-hover:!bg-white/100 bg-white/0 rounded-md",
        variant === "vertical" && "p-0",
        variant === "horizontal" && "pl-0 pr-16 py-16 md:p-16"
      )}
    >
      <a href={href || undefined} className="block w-full">
        <div
          className={cx(
            "flex items-center gap-8",
            variant === "vertical" && "flex-col items-start gap-y-18"
          )}
        >
          {icon && (
            <img className="w-20 opacity-64 h-auto" src={iconSrc} alt={label} />
          )}
          <div className="flex items-center gap-8">
            <h3
              className={cx(
                "",
                variant === "vertical" && "font-bold text-16 lg:text-20",
                variant === "horizontal" && "font-semibold text-16"
              )}
            >
              {label}
            </h3>
            <ArrowRight
              className={cx(
                "opacity-50 size-20",
                variant === "vertical" && "size-20",
                variant === "horizontal" && "size-20"
              )}
            />
          </div>
        </div>

        {description && (
          <p className="opacity-65 duration-200 ease-quad-out group-hover:opacity-100 text-14 mt-8">
            {description}
          </p>
        )}
      </a>
    </li>
  );
}
