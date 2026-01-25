"use client";

import cx from "classix";
import styles from "./HorizontalScroll.module.css";
import React from "react";

export interface HorizontalScrollProps {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  speed?: number; // Duration in seconds for one complete scroll cycle
  direction?: "left" | "right"; // Scroll direction
}

export default function HorizontalScroll({
  src,
  alt = "",
  className,
  style,
  speed = 20,
  direction = "right",
}: HorizontalScrollProps) {
  return (
    <div className={cx("overflow-hidden", className)} style={style}>
      <div
        className={cx(
          styles.scrollContainer,
          direction === "right" ? styles.scrollRight : styles.scrollLeft
        )}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {/* First copy */}
        <img src={src} alt={alt} className="h-auto flex-shrink-0" />
        {/* Second copy for seamless loop */}
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="h-auto flex-shrink-0"
        />
      </div>
    </div>
  );
}
