import { Link } from "@/types/data";
import Chip from "../Chip";
import GradientMask from "../GradientMask";
import HeadingGroup from "../HeadingGroup";
import HorizontalScroll from "../HorizontalScroll";
import LineArrangement from "../LineArrangement";
import LinkGridItem from "../LinkGridItem";
import ResponsiveImage from "../ResponsiveImage";
import Slice from "../Slice";
import LeoLogo from "../Icons/LeoLogo";

interface LeoProps {
  subheading: string;
  chips: string[];
  button: Link;
  lists: {
    heading: string;
    items: { label: string; description: string; icon: string }[];
  }[];
}

export default function Leo({ subheading, button, lists, chips }: LeoProps) {
  return (
    <div>
      <Slice className="relative">
        <HeadingGroup subheading={subheading} button={button}>
          Build privacy-first with{" "}
          <span className="inline-flex items-baseline gap-8 ml-10 translate-y-1">
            <LeoLogo className="h-[.8em] pt-3 w-auto" />
          </span>
        </HeadingGroup>
        <div className="relative">
          <div className="relative z-2 mt-48 lg:mt-56">
            <img src="/images/leo/leo_desktop.svg" alt="Leo" />
            <GradientMask position="bottom" className="z-3 h-240 lg:h-460" />
          </div>
          <HorizontalScroll
            src="/images/leo/leo_backer_lower.svg"
            className="absolute z-1 h-auto top-[10%]"
            style={{
              left: "50%",
              transform: "translateX(-50%)",
              width: "100vw",
            }}
            speed={30}
            direction="right"
          />
          <HorizontalScroll
            src="/images/leo/leo_backer_lower.svg"
            className="absolute z-1 h-auto bottom-[8%]"
            style={{
              left: "50%",
              transform: "translateX(-50%)",
              width: "100vw",
            }}
            speed={25}
            direction="left"
          />
        </div>

        <ul className="flex-center md:hidden flex-wrap gap-8">
          {chips.map((chip) => (
            <Chip key={chip} label={chip} />
          ))}
        </ul>

        <ul className="grid grid-cols-1 mt-40 md:mt-72 lg:mt-40 md:grid-cols-2 lg:grid-cols-3 gap-y-48">
          {lists.map((list) => (
            <li key={list.heading} className="list-none w-full">
              <h3 className="text-12-mono mb-32 opacity-50 font-mono uppercase">
                {list.heading}
              </h3>
              <ul className="flex flex-col lg:gap-y-40 gap-y-32">
                {list?.items?.map((item) => (
                  <LinkGridItem
                    variant="vertical"
                    key={item.label}
                    // href={item.href}
                    {...item}
                  />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Slice>
      <LineArrangement
        variant="pageBreak"
        className="my-48 md:my-64 lg:my-90"
      />
    </div>
  );
}
