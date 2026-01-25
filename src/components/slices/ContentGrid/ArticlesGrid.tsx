"use client";

import Button from "@/components/Button";
import Slider from "@/components/Slider";
import type { ContentfulImage, Link } from "@/types/data";
import cx from "classix";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";
import { useAnimateColorText } from "@/lib/animation/animateColorText";

interface ArticleProps {
  heading: string;
  category: string;
  thumbnail: ContentfulImage;
  byline: string;
  size?: "small" | "large";
  href: string;
}

interface ArticlesGridProps {
  heading: string;
  cta: Link;
  articles: ArticleProps[];
}

const ArticleCard = ({
  heading,
  category,
  thumbnail = "/images/article_placeholder_pink.jpg",
  byline,
  size = "small",
  href,
}: ArticleProps) => {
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
        "w-[94%] md:w-auto cursor-pointer shrink-0 list-none",
        size === "small" && "md:col-span-1",
        size === "large" && "lg:col-span-2"
      )}
    >
      <a href={href || undefined}>
        <img
          src={thumbnail}
          className={cx(
            "object-cover overflow-hidden aspect-square mb-16 w-full",
            size === "small" && "md:aspect-[1.81/1] rounded-[1.2rem]",
            size === "large" && "md:aspect-[2.06/1] rounded-lg"
          )}
          alt={heading}
        />
        <div className="flex flex-col gap-12">
          <h2 className="text-12-mono opacity-50 font-mono uppercase">
            {category}
          </h2>
          <h3
            className={cx(
              "font-bold",
              size === "small" && " text-16 lg:text-24",
              size === "large" && "text-24 lg:text-28"
            )}
          >
            {heading}
          </h3>
          <p className="opacity-65 leading-[1.5] text-14 font-medium">
            {byline}
          </p>
        </div>
      </a>
    </li>
  );
};

export default function ArticlesGrid({
  heading,
  cta,
  articles,
}: ArticlesGridProps) {
  const { ref: headingRef1 } = useAnimateColorText({
    animation: {
      duration: 0.1,
      ease: "expo.out",
      stagger: 0.01,
      delay: 0.2,
      color: "#957BFE",
    },
    intersection: {
      threshold: 0.1,
      triggerOnce: false,
    },
  });

  const { ref: headingRef2 } = useAnimateColorText({
    animation: {
      duration: 0.1,
      ease: "expo.out",
      stagger: 0.01,
      delay: 0.2,
      color: "#957BFE",
    },
    intersection: {
      threshold: 0.1,
      triggerOnce: false,
    },
  });

  return (
    <section className="grid-contain px-0 md:px-margin-1 lg:px-100">
      <ul className="md:grid md:grid-cols-2 lg:grid-cols-4 hidden gap-y-50 gap-x-8 lg:gap-x-16">
        <li className="cols-span-1 lg:col-span-2 lg:w-495">
          <h2
            ref={headingRef1 as any}
            className="text-28 mb-24 lg:mb-20 lg:text-48 font-bold"
          >
            {heading}
          </h2>
          <Button variant="dark" label={cta.label} href={cta.href} />
        </li>
        {articles.map((article, index) => (
          <ArticleCard
            size={index === 0 ? "large" : "small"}
            key={index}
            {...article}
          />
        ))}
      </ul>
      <div className="block w-full overflow-hidden md:hidden">
        <div className="px-margin-1">
          <h2
            ref={headingRef2 as any}
            className="text-28 w-3/4 mb-24 lg:mb-20 lg:text-48 font-bold"
          >
            {heading}
          </h2>
          <Button
            variant="dark"
            className="mb-32"
            label={cta.label}
            href={cta.href}
          />
        </div>

        <Slider className="w-[96vw] px-margin-1">
          {articles.map((article, index) => (
            <ArticleCard key={`${index}-${article.heading}`} {...article} />
          ))}
        </Slider>
      </div>
    </section>
  );
}
