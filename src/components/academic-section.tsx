"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineHeader,
  TimelineIcon,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";
import { academicData } from "@/config/site";
import { AnimatedSection } from "./animations/animated-section";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const MotionTimelineItem = motion.create(TimelineItem);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: EASE_OUT,
    },
  },
};

export function AcademicExperienceSection() {
  return (
    <AnimatedSection id="academic-experience">
      <div className="mb-12 flex flex-col items-center gap-3 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Academic Experience
        </h2>
        <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          My educational background and academic achievements.
        </p>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-3xl"
      >
        <Timeline>
          {academicData.map((item, index) => (
            <MotionTimelineItem
              key={`${item.degree}-${item.institution}`}
              variants={itemVariants}
            >
              {index !== academicData.length - 1 && <TimelineConnector />}
              <TimelineIcon icon={GraduationCap} />
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{item.degree}</TimelineTitle>
                  <TimelineTime>{item.duration}</TimelineTime>
                </TimelineHeader>
                <TimelineDescription className="text-base font-medium text-foreground">
                  {item.institution}
                </TimelineDescription>
                <TimelineDescription className="mt-1.5 leading-relaxed">
                  {item.description}
                </TimelineDescription>
              </TimelineContent>
            </MotionTimelineItem>
          ))}
        </Timeline>
      </motion.div>
    </AnimatedSection>
  );
}
