import React, { useState, useEffect } from "react";
import "./App.css";

type Mass = "light" | "medium" | "heavy";
type BandId = "near" | "medium" | "far" | "overshoot";

interface ShotResult {
  angle: number;
  force: number;
  mass: Mass;
  range: number; // 0–MAX_RANGE
  band: BandId;
  predictedBand?: BandId;
  predictionCorrect?: boolean;
}

const G = 9.81;
const MAX_RANGE = 100; // abstraktní jednotky pro rozdělení pásem

function computeRange(angleDeg: number, force: number, mass: Mass): number {
  const angleRad = (angleDeg * Math.PI) / 180;
  const massFactor = mass === "light" ? 0.8 : mass === "medium" ? 1 : 1.3;
  const v0 = (force * 5) / massFactor; // jednoduché škálování
  const rawRange = (v0 * v0 * Math.sin(2 * angleRad)) / G;

  // normalizace na 0–MAX_RANGE
  const normalized = Math.min(rawRange / 60, 1); // 60 je jen zvolená konstanta
  return normalized * MAX_RANGE;
}

function getBandForRange(range: number): BandId {
  const ratio = range / MAX_RANGE;
  if (ratio < 0.25) return "near";
  if (ratio < 0.5) return "medium";
  if (ratio < 0.8) return "far";
  return "overshoot";
}

const bandLabels: Record<BandId, string> = {
  near: "Near",
  medium: "Medium",
  far: "Far",
  overshoot: "Overshoot",
};

const massLabels: Record<Mass, string> = {
  light: "Light",
  medium: "Medium",
  heavy: "Heavy",
};

const App: React.FC = () => {
  const [angle, setAngle] = useState(45);
  const [force, setForce] = useState(5);
  const [mass, setMass] = useState<Mass>("medium");
  const [predictedBand, setPredictedBand] = useState<BandId | undefined>(
    undefined
  );

  const [isAnimating, setIsAnimating] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [currentShot, setCurrentShot] = useState<ShotResult | null>(null);
  const [lastShot, setLastShot] = useState<ShotResult | null>(null);

  // animace projektilu
  useEffect(() => {
    if (!isAnimating || !currentShot) return;

    let start: number | null = null;

    const duration = 1200; // ms

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      setAnimationProgress(progress);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // animace hotová
        const finalShot: ShotResult = { ...currentShot };
        setLastShot(finalShot);
        setIsAnimating(false);
      }
    };

    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [isAnimating, currentShot]);

  const handleFire = () => {
    if (isAnimating) return;

    const range = computeRange(angle, force, mass);
    const band = getBandForRange(range);
    const predictionCorrect =
      predictedBand !== undefined ? predictedBand === band : undefined;

    const shot: ShotResult = {
      angle,
      force,
      mass,
      range,
      band,
      predictedBand,
      predictionCorrect,
    };

    setCurrentShot(shot);
    setAnimationProgress(0);
    setIsAnimating(true);
  };

  // výpočet pozice projektilu v SVG podle aktuálního stavu
  const getProjectilePosition = () => {
    if (!currentShot) {
      return { x: 20, y: 170 };
    }
    const t = animationProgress; // 0–1
    const xRange = currentShot.range;
    const x = t * xRange;

    // jednoduchá parabola 4t(1-t) – max v 0.5
    const yNorm = 4 * t * (1 - t);
    const heightScalePx = 120;

    const svgWidth = 400;
    const paddingLeft = 20;
    const usableWidth = svgWidth - paddingLeft - 20;

    const xPx = paddingLeft + (x / MAX_RANGE) * usableWidth;
    const groundY = 170;
    const yPx = groundY - yNorm * heightScalePx;

    return { x: xPx, y: yPx };
  };

  const projPos = getProjectilePosition();

  return (
    <div className="app">
      <h1>Catapult Physics Prototype</h1>
      <div className="layout">
        <div className="panel">
          <h2>Controls</h2>

          <div className="control-group">
            <div className="control-header">Angle: {angle}°</div>
            <div className="buttons-row">
              <button
                onClick={() => setAngle((a) => Math.max(10, a - 5))}
                disabled={isAnimating}
              >
                Angle -
              </button>
              <button
                onClick={() => setAngle((a) => Math.min(80, a + 5))}
                disabled={isAnimating}
              >
                Angle +
              </button>
            </div>
          </div>

          <div className="control-group">
            <div className="control-header">Force: {force}</div>
            <div className="buttons-row">
              <button
                onClick={() => setForce((f) => Math.max(1, f - 1))}
                disabled={isAnimating}
              >
                Force -
              </button>
              <button
                onClick={() => setForce((f) => Math.min(10, f + 1))}
                disabled={isAnimating}
              >
                Force +
              </button>
            </div>
          </div>

          <div className="control-group">
            <div className="control-header">Projectile mass</div>
            <div className="buttons-row">
              {(["light", "medium", "heavy"] as Mass[]).map((m) => (
                <button
                  key={m}
                  className={m === mass ? "selected" : ""}
                  onClick={() => setMass(m)}
                  disabled={isAnimating}
                >
                  {massLabels[m]}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <div className="control-header">Prediction (optional)</div>
            <div className="buttons-row wrap">
              {(["near", "medium", "far", "overshoot"] as BandId[]).map(
                (band) => (
                  <button
                    key={band}
                    className={predictedBand === band ? "selected" : ""}
                    onClick={() =>
                      setPredictedBand(
                        predictedBand === band ? undefined : band
                      )
                    }
                    disabled={isAnimating}
                  >
                    {bandLabels[band]}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="control-group">
            <button className="fire-btn" onClick={handleFire} disabled={isAnimating}>
              {isAnimating ? "Flying..." : "FIRE"}
            </button>
          </div>
        </div>

        <div className="panel">
          <h2>Simulation</h2>
          <svg width={400} height={200} className="sim-svg">
            {/* ground */}
            <line x1={20} y1={170} x2={380} y2={170} stroke="#333" strokeWidth={2} />

            {/* distance bands */}
            {["near", "medium", "far", "overshoot"].map((band, index) => {
              const bandWidth = (360 / 4) * 1; // 4 pásma
              const x = 20 + index * bandWidth;
              const colors = ["#e0f7fa", "#e8f5e9", "#fff8e1", "#ffebee"];
              return (
                <g key={band}>
                  <rect
                    x={x}
                    y={150}
                    width={bandWidth}
                    height={20}
                    fill={colors[index]}
                    stroke="#ccc"
                  />
                  <text
                    x={x + bandWidth / 2}
                    y={164}
                    textAnchor="middle"
                    fontSize={10}
                  >
                    {bandLabels[band as BandId]}
                  </text>
                </g>
              );
            })}

            {/* catapult "base" */}
            <rect x={10} y={150} width={20} height={20} fill="#795548" />

            {/* projectile */}
            <circle cx={projPos.x} cy={projPos.y} r={6} fill="#ff5722" />
          </svg>

          <div className="feedback">
            <h3>Last shot</h3>
            {lastShot ? (
              <div className="feedback-body">
                <div>Angle: {lastShot.angle}°</div>
                <div>Force: {lastShot.force}</div>
                <div>Mass: {massLabels[lastShot.mass]}</div>
                <div>Hit band: {bandLabels[lastShot.band]}</div>
                {lastShot.predictedBand && (
                  <>
                    <div>
                      Predicted: {bandLabels[lastShot.predictedBand]}
                    </div>
                    <div>
                      Prediction correct:{" "}
                      {lastShot.predictionCorrect ? "Yes" : "No"}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <p>No shots yet. Set parameters and press FIRE.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
