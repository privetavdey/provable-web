import gsap from "gsap";
import Tempus from "tempus";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useGSAP } from "@gsap/react";

const defaults = {
  ease: "expo.out",
  duration: 1.2,
};

if (typeof window !== "undefined") {
  gsap.ticker.remove(gsap.updateRoot);
  Tempus.add((time) => {
    gsap.updateRoot(time / 1000);
  });
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

gsap.defaults(defaults);

export default gsap;
export { useGSAP, SplitText, ScrollTrigger };
