import type { ReactNode } from "react";

/** One moment of a mode's film: what the computer and the phone show, and how the phone is held. */
export type Frame = {
  screen: ReactNode;
  phone: ReactNode;
  /** Degrees the phone is turned (gyro modes). */
  tilt?: { x: number; y: number };
  /** 0…1: the phone buzzing (rumble, a timer mark). */
  shake?: number;
  /** The volume-down key is pressed. */
  volume?: boolean;
};
