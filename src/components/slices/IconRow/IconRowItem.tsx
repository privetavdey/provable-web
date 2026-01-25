import cx from "classix";
import styles from "./icon-row.module.css";
import { useMousePosition } from "@/lib/hooks/useMousePosition";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

interface IconItemProps {
  heading: string;
  blurb: string;
  label?: string;
  icon: string;
}

export default function IconRowItem({ heading, icon, blurb }: IconItemProps) {
  const { ref } = useMousePosition(({ normalizedX, normalizedY }) => {
    if (!ref.current) return;
    ref.current.style.setProperty("--x", normalizedX.toString());
    ref.current.style.setProperty("--y", normalizedY.toString());
  });

  const { ref: alphaRef } = useAnimateAlpha({
    animation: {
      duration: 1.2,
      ease: "power2.out",
      delay: 0,
    },
    intersection: {
      threshold: 0.2,
      triggerOnce: false,
    },
  });

  return (
    <div
      ref={alphaRef as React.RefObject<HTMLDivElement>}
      key={heading}
      style={
        {
          "--icon-mask-image": `url(${icon})`,
        } as React.CSSProperties
      }
      className={cx("text-center w-full lg:px-0 md:px-200 px-0", styles.icon)}
    >
      <div className="z-1 group mx-auto flex-center">
        <div className="relative" ref={ref as React.RefObject<HTMLDivElement>}>
          <img src={icon} className="h-180 w-auto" alt={heading} />
          <div data-backer className="absolute z-2 inset-0 size-full">
            <div className="bg-[#8148FF] rounded-full relative z-2 translate-x-[calc(var(--x)*100%)] translate-y-[calc(var(--y)*100%)] duration-300 opacity-0 group-hover:opacity-100 size-150" />
          </div>
        </div>
      </div>
      <h3 className="text-24 lg:text-28 mt-48 font-bold">{heading}</h3>
      <p className="opacity-65 mt-16">{blurb}</p>
    </div>
  );
}
