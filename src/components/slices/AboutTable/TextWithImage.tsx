import Button from "@/components/Button";

import type { ContentfulImage, LinkButton } from "@/types/data";
import styles from "./text-with-image.module.css";
import cx from "classix";

interface TextWithImageProps {
  heading: string;
  blurb: string;
  cta: LinkButton;
  subhead: string;
  secondaryText: string;
  image: ContentfulImage;
}

export default function TextWithImage({
  heading,
  blurb,
  cta,
  secondaryText,
  image,
  subhead,
}: TextWithImageProps) {
  return (
    <div
      className={cx(
        "lg:flex lg:mb-0 mb-10 lg:px-0 gap-gutter-1 group",
        styles["text-with-image"]
      )}
    >
      <div className="lg:group-even:cols-ml-1 shrink-0 lg:group-odd:cols-mr-1 p-32 rounded-lg w-full lg:w-1/2 bg-black/4">
        <h2 className="text-12-mono mb-32 font-mono uppercase">{subhead}</h2>
        <img
          src={image}
          alt={heading}
          className="w-180 shrink-0 mb-32 lg:w-150 h-auto"
        />
        <h3 className="text-24 font-bold mb-16 lg:text-28 lg:cols-w-4">
          {heading}
        </h3>
        <p className="text-14 opacity-64 mb-16">{blurb}</p>
        {cta?.label && <Button label={cta.label} variant="outline" />}
      </div>
      <div className="w-full relative overflow-hidden">
        <div className={cx("flex absolute inset-0", styles["animated-image"])}>
          <img
            src="/images/about/about_line_filler.svg"
            className="size-full max-lg:hidden object-cover flex-shrink-0"
            alt=""
          />
          <img
            src="/images/about/about_line_filler.svg"
            className="size-full max-lg:hidden object-cover flex-shrink-0"
            alt=""
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
