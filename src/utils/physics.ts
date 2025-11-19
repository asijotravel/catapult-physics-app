import { Mass, BandId } from "../types";

const MAX_RANGE = 800; // pixels or arbitrary units

/**
 * Computes the range of a projectile based on angle, force, and mass
 * Simplified physics - not physically accurate but consistent and intuitive
 */
export function computeRange(
  angleDeg: number,
  force: number,
  mass: Mass
): number {
  const angleRad = (angleDeg * Math.PI) / 180;
  const g = 9.81;

  // Mass factor: heavier projectiles travel less distance for same force
  const massFactor =
    mass === "light" ? 0.8 : mass === "medium" ? 1.0 : 1.3;

  // Initial velocity based on force, scaled by mass
  const v0 = (force * 5) / massFactor;

  // Simplified range formula (projectile motion)
  // Using sin(2θ) for range, with some scaling
  const range = (v0 * v0 * Math.sin(2 * angleRad)) / g;

  // Scale to fit our display (arbitrary scaling factor)
  return Math.min(range * 8, MAX_RANGE);
}

/**
 * Determines which distance band a given range falls into
 */
export function getBandForRange(range: number): BandId {
  const nearEnd = 0.25 * MAX_RANGE;
  const mediumEnd = 0.5 * MAX_RANGE;
  const farEnd = 0.8 * MAX_RANGE;

  if (range < nearEnd) {
    return "near";
  } else if (range < mediumEnd) {
    return "medium";
  } else if (range < farEnd) {
    return "far";
  } else {
    return "overshoot";
  }
}

/**
 * Gets the display name for a band
 */
export function getBandDisplayName(band: BandId): string {
  switch (band) {
    case "near":
      return "Near";
    case "medium":
      return "Medium";
    case "far":
      return "Far";
    case "overshoot":
      return "Overshoot";
  }
}

/**
 * Gets the color for a band (for visualization)
 */
export function getBandColor(band: BandId): string {
  switch (band) {
    case "near":
      return "#4CAF50"; // Green
    case "medium":
      return "#2196F3"; // Blue
    case "far":
      return "#FF9800"; // Orange
    case "overshoot":
      return "#F44336"; // Red
  }
}

