"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FocusEvent as ReactFocusEvent, PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroAction = "start" | "work";

type ActionBounds = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type ActionGeometry = Record<HeroAction, ActionBounds>;

const MotionLink = motion.create(Link);
const LIQUID_SPRING = { type: "spring", stiffness: 420, damping: 30, mass: 0.72 } as const;
const STRETCH_SPRING = { stiffness: 320, damping: 28, mass: 0.55 } as const;
const INK = [16, 17, 14] as const;
const WHITE = [255, 255, 255] as const;

function sameBounds(first: ActionBounds, second: ActionBounds) {
  return (
    Math.abs(first.left - second.left) < 0.25 &&
    Math.abs(first.top - second.top) < 0.25 &&
    Math.abs(first.width - second.width) < 0.25 &&
    Math.abs(first.height - second.height) < 0.25
  );
}

function sameGeometry(first: ActionGeometry, second: ActionGeometry) {
  return sameBounds(first.start, second.start) && sameBounds(first.work, second.work);
}

function coverageBlendForBounds(bounds: ActionBounds | undefined, values: number[]) {
  if (!bounds) return null;
  const [left, top, width, height, scaleX, scaleY] = values;
  if (width <= 0 || height <= 0) return null;

  const visualLeft = left + (width * (1 - scaleX)) / 2;
  const visualRight = left + (width * (1 + scaleX)) / 2;
  const visualTop = top + (height * (1 - scaleY)) / 2;
  const visualBottom = top + (height * (1 + scaleY)) / 2;
  const innerLeft = bounds.left + bounds.width * 0.1;
  const innerRight = bounds.left + bounds.width * 0.9;
  const innerTop = bounds.top + bounds.height * 0.12;
  const innerBottom = bounds.top + bounds.height * 0.88;
  const horizontalCoverage = Math.max(
    0,
    Math.min(visualRight, innerRight) - Math.max(visualLeft, innerLeft),
  ) / (innerRight - innerLeft);
  const verticalCoverage = Math.max(
    0,
    Math.min(visualBottom, innerBottom) - Math.max(visualTop, innerTop),
  ) / (innerBottom - innerTop);
  const coverage = Math.max(0, Math.min(1, horizontalCoverage * verticalCoverage));
  const progress = Math.max(0, Math.min(1, (coverage - 0.08) / 0.84));
  return progress * progress * (3 - 2 * progress);
}

function mixColor(from: readonly number[], to: readonly number[], blend: number) {
  const channels = from.map((channel, index) => Math.round(channel + (to[index] - channel) * blend));
  return `rgb(${channels.join(", ")})`;
}

function colorForCoverage(bounds: ActionBounds | undefined, values: number[], action: HeroAction) {
  const blend = coverageBlendForBounds(bounds, values);
  if (blend === null) return action === "start" ? mixColor(INK, WHITE, 1) : mixColor(INK, WHITE, 0);
  return mixColor(INK, WHITE, blend);
}

function startBackgroundForCoverage(bounds: ActionBounds | undefined, values: number[]) {
  const blend = coverageBlendForBounds(bounds, values);
  return mixColor(WHITE, INK, blend ?? 1);
}

export function HeroActions() {
  const containerRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLAnchorElement>(null);
  const workRef = useRef<HTMLAnchorElement>(null);
  const pointerInsideRef = useRef(false);
  const pointerActionRef = useRef<HeroAction | null>(null);
  const measuredGeometryRef = useRef<ActionGeometry | null>(null);
  const hasMeasuredRef = useRef(false);
  const [activeAction, setActiveActionState] = useState<HeroAction>("start");
  const [geometry, setGeometry] = useState<ActionGeometry | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

  const liquidLeft = useMotionValue(0);
  const liquidTop = useMotionValue(0);
  const liquidWidth = useMotionValue(0);
  const liquidHeight = useMotionValue(0);
  const horizontalVelocity = useVelocity(liquidLeft);
  const verticalVelocity = useVelocity(liquidTop);
  const horizontalStretch = useSpring(
    useTransform(horizontalVelocity, [-1600, 0, 1600], [1.05, 1, 1.05]),
    STRETCH_SPRING,
  );
  const verticalStretch = useSpring(
    useTransform(verticalVelocity, [-900, 0, 900], [1.04, 1, 1.04]),
    STRETCH_SPRING,
  );
  const colorInputs = [liquidLeft, liquidTop, liquidWidth, liquidHeight, horizontalStretch, verticalStretch];
  const startTextColor = useTransform(colorInputs, (values) =>
    colorForCoverage(measuredGeometryRef.current?.start, values as number[], "start"),
  );
  const workTextColor = useTransform(colorInputs, (values) =>
    colorForCoverage(measuredGeometryRef.current?.work, values as number[], "work"),
  );
  const startBackgroundColor = useTransform(colorInputs, (values) =>
    startBackgroundForCoverage(measuredGeometryRef.current?.start, values as number[]),
  );

  const setActiveAction = (action: HeroAction) => {
    setActiveActionState((current) => (current === action ? current : action));
  };

  const handleActionPointerEnter = (action: HeroAction) => {
    pointerActionRef.current = action;
    setActiveAction(action);
  };

  const handleActionPointerLeave = (action: HeroAction) => {
    if (pointerActionRef.current === action) pointerActionRef.current = null;
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    const startButton = startRef.current;
    const workButton = workRef.current;
    if (!container || !startButton || !workButton) return;

    const measure = () => {
      const containerBounds = container.getBoundingClientRect();
      const toLocalBounds = (element: HTMLAnchorElement): ActionBounds => {
        const bounds = element.getBoundingClientRect();
        return {
          left: bounds.left - containerBounds.left,
          top: bounds.top - containerBounds.top,
          width: bounds.width,
          height: bounds.height,
        };
      };
      const nextGeometry: ActionGeometry = {
        start: toLocalBounds(startButton),
        work: toLocalBounds(workButton),
      };
      const previousGeometry = measuredGeometryRef.current;
      if (previousGeometry && sameGeometry(previousGeometry, nextGeometry)) return;

      measuredGeometryRef.current = nextGeometry;
      if (!hasMeasuredRef.current) {
        liquidLeft.set(nextGeometry.start.left);
        liquidTop.set(nextGeometry.start.top);
        liquidWidth.set(nextGeometry.start.width);
        liquidHeight.set(nextGeometry.start.height);
        hasMeasuredRef.current = true;
      }
      setGeometry(nextGeometry);
    };

    measure();
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    resizeObserver?.observe(container);
    resizeObserver?.observe(startButton);
    resizeObserver?.observe(workButton);
    window.addEventListener("resize", measure);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [liquidHeight, liquidLeft, liquidTop, liquidWidth]);

  useEffect(() => {
    if (!geometry) return;

    const target = geometry[activeAction];
    const transition = prefersReducedMotion ? { duration: 0.01 } : LIQUID_SPRING;
    const animations = [
      animate(liquidLeft, target.left, transition),
      animate(liquidTop, target.top, transition),
      animate(liquidWidth, target.width, transition),
      animate(liquidHeight, target.height, transition),
    ];

    return () => animations.forEach((animation) => animation.stop());
  }, [activeAction, geometry, liquidHeight, liquidLeft, liquidTop, liquidWidth, prefersReducedMotion]);

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return;

    pointerInsideRef.current = false;
    pointerActionRef.current = null;
    const focusedTarget = document.activeElement;
    if (event.currentTarget.contains(focusedTarget)) {
      setActiveAction(focusedTarget === workRef.current ? "work" : "start");
    } else {
      setActiveAction("start");
    }
  };

  const handleBlurCapture = (event: ReactFocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget;
    if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return;
    if (pointerActionRef.current) {
      setActiveAction(pointerActionRef.current);
    } else if (!pointerInsideRef.current) {
      setActiveAction("start");
    }
  };

  return (
    <div
      ref={containerRef}
        className="hero-actions mt-8"
        data-active={activeAction}
        onPointerEnter={() => {
          pointerInsideRef.current = true;
        }}
      onPointerLeave={handlePointerLeave}
      onBlurCapture={handleBlurCapture}
    >
      <motion.span
        className="hero-liquid"
        aria-hidden="true"
        style={{
          left: liquidLeft,
          top: liquidTop,
          width: liquidWidth,
          height: liquidHeight,
          scaleX: prefersReducedMotion ? 1 : horizontalStretch,
          scaleY: prefersReducedMotion ? 1 : verticalStretch,
        }}
      />

      <MotionLink
        ref={startRef}
        href="/contact#project"
        style={{ color: startTextColor, backgroundColor: startBackgroundColor }}
        className={cn(
          buttonVariants({ variant: "primary", size: "lg" }),
          "hero-action-link hero-action-link--start bg-transparent hover:bg-transparent",
        )}
        onPointerEnter={() => handleActionPointerEnter("start")}
        onPointerLeave={() => handleActionPointerLeave("start")}
        onFocus={() => setActiveAction("start")}
      >
        Start Your Project <ArrowUpRight size={15} aria-hidden="true" />
      </MotionLink>

      <MotionLink
        ref={workRef}
        href="/work"
        style={{ color: workTextColor }}
        className="hero-action-link hero-action-link--work"
        onPointerEnter={() => handleActionPointerEnter("work")}
        onPointerLeave={() => handleActionPointerLeave("work")}
        onFocus={() => setActiveAction("work")}
      >
        <span className="hero-action-work-label">Explore Our Work</span>
        <ArrowRight size={14} aria-hidden="true" />
      </MotionLink>
    </div>
  );
}
