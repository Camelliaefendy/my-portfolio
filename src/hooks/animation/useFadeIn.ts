import { Variants } from "framer-motion"

type FadeInOptions = {
  delay?: number;
  y?: number;
};

export const useFadeIn = ({
  delay = 0,
  y = 24
}: FadeInOptions = {}): Variants => {
  return {
    hidden: {
      opacity: 0,
      y
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: "easeIn"
      }
    }
  };
};
