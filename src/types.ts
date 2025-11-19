export type Mass = "light" | "medium" | "heavy";
export type BandId = "near" | "medium" | "far" | "overshoot";

export interface ShotResult {
  angle: number;
  force: number;
  mass: Mass;
  range: number;
  band: BandId;
  predictedBand?: BandId;
  predictionCorrect?: boolean;
}

export interface AnimationState {
  isAnimating: boolean;
  progress: number; // 0 to 1
  currentShot?: ShotResult;
}

