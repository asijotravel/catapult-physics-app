import React, { useEffect, useRef } from "react";
import { ShotResult, AnimationState } from "../types";
import { getBandForRange, getBandColor, getBandDisplayName } from "../utils/physics";
import "./SimulationArea.css";

interface SimulationAreaProps {
  animationState: AnimationState;
  width?: number;
  height?: number;
}

const SimulationArea: React.FC<SimulationAreaProps> = ({
  animationState,
  width = 800,
  height = 400,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const MAX_RANGE = 800;
  const GROUND_Y = height - 50;
  const CATAPULT_X = 50;
  const CATAPULT_Y = GROUND_Y;
  const PROJECTILE_SIZE = 8;

  // Calculate band positions
  const nearEnd = 0.25 * MAX_RANGE;
  const mediumEnd = 0.5 * MAX_RANGE;
  const farEnd = 0.8 * MAX_RANGE;

  const getProjectilePosition = (): { x: number; y: number } | null => {
    if (!animationState.currentShot) {
      return null;
    }

    const { range } = animationState.currentShot;
    const progress = animationState.isAnimating 
      ? animationState.progress 
      : 1; // When animation completes, show at landing position

    // Calculate position along trajectory
    const x = CATAPULT_X + progress * range;
    // Simple parabolic arc: y = height * (4 * t * (1 - t))
    const maxHeight = range * 0.3; // Adjust for visual appeal
    const y = CATAPULT_Y - maxHeight * (4 * progress * (1 - progress));

    return { x, y };
  };

  const projectilePos = getProjectilePosition();

  // Draw trajectory path (optional, for visual aid)
  const getTrajectoryPath = (): string | null => {
    if (!animationState.currentShot || !animationState.isAnimating) {
      return null;
    }

    const { range } = animationState.currentShot;
    const maxHeight = range * 0.3;
    const steps = 50;
    let path = `M ${CATAPULT_X} ${CATAPULT_Y}`;

    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = CATAPULT_X + t * range;
      const y = CATAPULT_Y - maxHeight * (4 * t * (1 - t));
      path += ` L ${x} ${y}`;
    }

    return path;
  };

  return (
    <div className="simulation-area">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="simulation-svg"
      >
        {/* Background */}
        <rect width={width} height={height} fill="#e3f2fd" />

        {/* Ground */}
        <line
          x1={0}
          y1={GROUND_Y}
          x2={width}
          y2={GROUND_Y}
          stroke="#8d6e63"
          strokeWidth={4}
        />

        {/* Distance Bands */}
        <g className="distance-bands">
          {/* Near Band */}
          <rect
            x={CATAPULT_X}
            y={GROUND_Y - 30}
            width={nearEnd}
            height={30}
            fill={getBandColor("near")}
            opacity={0.3}
          />
          <text
            x={CATAPULT_X + nearEnd / 2}
            y={GROUND_Y - 15}
            textAnchor="middle"
            fontSize="12"
            fill="#333"
            fontWeight="600"
          >
            Near
          </text>

          {/* Medium Band */}
          <rect
            x={CATAPULT_X + nearEnd}
            y={GROUND_Y - 30}
            width={mediumEnd - nearEnd}
            height={30}
            fill={getBandColor("medium")}
            opacity={0.3}
          />
          <text
            x={CATAPULT_X + (nearEnd + mediumEnd) / 2}
            y={GROUND_Y - 15}
            textAnchor="middle"
            fontSize="12"
            fill="#333"
            fontWeight="600"
          >
            Medium
          </text>

          {/* Far Band */}
          <rect
            x={CATAPULT_X + mediumEnd}
            y={GROUND_Y - 30}
            width={farEnd - mediumEnd}
            height={30}
            fill={getBandColor("far")}
            opacity={0.3}
          />
          <text
            x={CATAPULT_X + (mediumEnd + farEnd) / 2}
            y={GROUND_Y - 15}
            textAnchor="middle"
            fontSize="12"
            fill="#333"
            fontWeight="600"
          >
            Far
          </text>

          {/* Overshoot Band */}
          <rect
            x={CATAPULT_X + farEnd}
            y={GROUND_Y - 30}
            width={width - CATAPULT_X - farEnd}
            height={30}
            fill={getBandColor("overshoot")}
            opacity={0.3}
          />
          <text
            x={CATAPULT_X + (farEnd + width) / 2}
            y={GROUND_Y - 15}
            textAnchor="middle"
            fontSize="12"
            fill="#333"
            fontWeight="600"
          >
            Overshoot
          </text>
        </g>

        {/* Trajectory Path (dashed line) */}
        {animationState.isAnimating && (
          <path
            d={getTrajectoryPath() || ""}
            stroke="#666"
            strokeWidth={1}
            strokeDasharray="5,5"
            fill="none"
            opacity={0.5}
          />
        )}

        {/* Catapult (simple representation) */}
        <g className="catapult">
          {/* Base */}
          <rect
            x={CATAPULT_X - 10}
            y={GROUND_Y - 20}
            width={20}
            height={20}
            fill="#795548"
          />
          {/* Arm */}
          {animationState.currentShot && (
            <line
              x1={CATAPULT_X}
              y1={GROUND_Y}
              x2={CATAPULT_X + 30}
              y2={GROUND_Y - 20}
              stroke="#5d4037"
              strokeWidth={4}
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Projectile */}
        {projectilePos && (
          <circle
            cx={projectilePos.x}
            cy={projectilePos.y}
            r={PROJECTILE_SIZE}
            fill="#f44336"
            stroke="#d32f2f"
            strokeWidth={2}
            className="projectile"
          />
        )}

        {/* Landing marker (when animation completes) */}
        {!animationState.isAnimating &&
          animationState.currentShot &&
          projectilePos && (
            <g className="landing-marker">
              <line
                x1={projectilePos.x}
                y1={GROUND_Y}
                x2={projectilePos.x}
                y2={GROUND_Y - 40}
                stroke={getBandColor(animationState.currentShot.band)}
                strokeWidth={3}
                strokeDasharray="3,3"
              />
              <circle
                cx={projectilePos.x}
                cy={GROUND_Y}
                r={6}
                fill={getBandColor(animationState.currentShot.band)}
              />
              <text
                x={projectilePos.x}
                y={GROUND_Y - 50}
                textAnchor="middle"
                fontSize="14"
                fill={getBandColor(animationState.currentShot.band)}
                fontWeight="bold"
              >
                {getBandDisplayName(animationState.currentShot.band)}
              </text>
            </g>
          )}
      </svg>
    </div>
  );
};

export default SimulationArea;

