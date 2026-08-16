// Spring physics per DESIGN.md — stiffness 100, damping 20. No linear easing.
export const spring = { type: 'spring', stiffness: 100, damping: 20 };

export const cascade = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

export const riseIn = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: spring },
};

export const slideIn = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0, transition: spring },
};

export const inView = { once: true, margin: '-12% 0px -12% 0px' };
