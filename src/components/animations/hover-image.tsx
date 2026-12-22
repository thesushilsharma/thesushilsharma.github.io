"use client";

import { useMotionValue, motion, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { TextReveal } from "./typography";

interface HoverImageProps {
  heading: string;
  imgSrc: string;
  subheading: string;
  price: string;
}

const MotionLink = motion.create(Link);
const MotionImage = motion.create(Image);

export const HoverImage = ({
  heading,
  imgSrc,
  subheading,
  price,
}: HoverImageProps) => {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["40%", "60%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  return (
    <MotionLink
      href={"#contact"}
      ref={ref}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      className="group relative flex items-center justify-between border-b border-white/10 py-4 transition-colors duration-500 md:py-6 md:px-16 hover:bg-white/5"
    >
      <div>
        <div className="flex items-center justify-between">
          <h4 className="relative z-10 block text-2xl sm:text-4xl font-semibold md:font-bold md:text-neutral-500 transition-colors duration-500 group-hover:text-neutral-50 md:text-6xl tracking-tighter">
            {heading}
          </h4>
          <span className="md:text-2xl text-foreground/50 md:hidden">
            {price}
          </span>
        </div>
        <p className="relative z-10 mt-2 block md:text-base text-sm text-foreground/50 transition-colors duration-500 group-hover:text-neutral-50 pt-2">
          {subheading}
        </p>
      </div>

      <MotionImage
        style={{
          top,
          left,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          initial: { scale: 0.92, opacity: 0, rotate: "-8deg" },
          whileHover: { scale: 1, opacity: 1, rotate: "6deg" },
        }}
        transition={{ type: "spring", bounce: 0, duration: 0.35 }}
        src={imgSrc}
        width={256}
        height={192}
        className="absolute z-0 h-24 w-32 rounded-lg object-cover md:h-48 md:w-64 max-md:hidden"
        alt={`Image representing a link for ${heading}`}
      />

      <motion.div
        variants={{
          initial: {
            x: "25%",
            opacity: 0,
          },
          whileHover: {
            x: "0%",
            opacity: 1,
          },
        }}
        transition={{ type: "spring" }}
        className="z-10 md:p-4 grid justify-items-end gap-2 max-md:hidden"
      >
        <span className="md:text-2xl text-neutral-50 pr-1">{price}</span>
        <div className="border border-white/50 rounded-full py-2 px-4 text-white">
          <TextReveal>Discuss the project</TextReveal>
        </div>
      </motion.div>
    </MotionLink>
  );
};
