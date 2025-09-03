import { Variants } from "framer-motion";

export const FADE: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
  },
};

export const SLIDE_LEFT: Variants = {
  hidden: {
    x: 100,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      duration: 0.5,
    },
  },
  exit: {
    x: -100,
    opacity: 0,
  },
};

export const SLIDE_RIGHT: Variants = {
  hidden: {
    x: -100,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      duration: 0.5,
    },
  },
  exit: {
    x: 100,
    opacity: 0,
  },
};

export const SCALE_UP: Variants = {
  hidden: {
    scale: 0,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      duration: 0.5,
    },
  },
  exit: {
    scale: 0.8,
    opacity: 0,
  },
};