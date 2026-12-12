"use client";

import React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface HeroRadarProps {
  blips: { label: string; position: number }[];
}

export function HeroRadar({ blips }: HeroRadarProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  const tx1 = useTransform(sx, [-1, 1], [-7, 7]);
  const ty1 = useTransform(sy, [-1, 1], [-7, 7]);
  const tx2 = useTransform(sx, [-1, 1], [10, -10]);
  const ty2 = useTransform(sy, [-1, 1], [-10, 10]);
  const tx3 = useTransform(sx, [-1, 1], [-9, 9]);
  const ty3 = useTransform(sy, [-1, 1], [-9, 9]);
  const tx4 = useTransform(sx, [-1, 1], [6, -6]);
  const ty4 = useTransform(sy, [-1, 1], [-6, 6]);
  const tx = [tx1, tx2, tx3, tx4];
  const ty = [ty1, ty2, ty3, ty4];

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="pz-visual"
      aria-hidden="true"
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div className="pz-visual-ring" />
      <div className="pz-visual-ring pz-visual-ring--outer" />
      <div className="pz-visual-sweep" />
      <div className="pz-visual-core">
        <span className="pz-grad-text">blipzy</span>
        <i className="pz-visual-pulse" />
      </div>

      {blips.map((blip, index) => (
        <div
          key={blip.label}
          className={`pz-blip-anchor pz-blip-anchor--${blip.position}`}
        >
          <motion.div
            className="pz-blip pz-blip--parallax pz-reveal"
            style={reduce ? undefined : { x: tx[index], y: ty[index] }}
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.45 + index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <i />
            {blip.label}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
