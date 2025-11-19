import React from "react";
import { Mass, BandId } from "../types";
import "./ControlPanel.css";

interface ControlPanelProps {
  angle: number;
  force: number;
  mass: Mass;
  predictedBand?: BandId;
  onAngleChange: (delta: number) => void;
  onForceChange: (delta: number) => void;
  onMassChange: (mass: Mass) => void;
  onPredictionChange: (band: BandId) => void;
  onFire: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  angle,
  force,
  mass,
  predictedBand,
  onAngleChange,
  onForceChange,
  onMassChange,
  onPredictionChange,
  onFire,
}) => {
  const bands: BandId[] = ["near", "medium", "far", "overshoot"];

  return (
    <div className="control-panel">
      <h2>Controls</h2>

      {/* Angle Control */}
      <div className="control-group">
        <label>Angle: {angle}°</label>
        <div className="button-group">
          <button
            onClick={() => onAngleChange(-5)}
            disabled={angle <= 10}
            className="control-button"
          >
            Angle −
          </button>
          <button
            onClick={() => onAngleChange(5)}
            disabled={angle >= 80}
            className="control-button"
          >
            Angle +
          </button>
        </div>
      </div>

      {/* Force Control */}
      <div className="control-group">
        <label>Force: {force}</label>
        <div className="button-group">
          <button
            onClick={() => onForceChange(-1)}
            disabled={force <= 1}
            className="control-button"
          >
            Force −
          </button>
          <button
            onClick={() => onForceChange(1)}
            disabled={force >= 10}
            className="control-button"
          >
            Force +
          </button>
        </div>
      </div>

      {/* Mass Selection */}
      <div className="control-group">
        <label>Projectile Mass</label>
        <div className="mass-buttons">
          <button
            onClick={() => onMassChange("light")}
            className={`mass-button ${mass === "light" ? "active" : ""}`}
          >
            Light
          </button>
          <button
            onClick={() => onMassChange("medium")}
            className={`mass-button ${mass === "medium" ? "active" : ""}`}
          >
            Medium
          </button>
          <button
            onClick={() => onMassChange("heavy")}
            className={`mass-button ${mass === "heavy" ? "active" : ""}`}
          >
            Heavy
          </button>
        </div>
      </div>

      {/* Prediction */}
      <div className="control-group">
        <label>Predict Distance Band</label>
        <div className="prediction-buttons">
          {bands.map((band) => (
            <button
              key={band}
              onClick={() => onPredictionChange(band)}
              className={`prediction-button ${
                predictedBand === band ? "active" : ""
              }`}
            >
              {band.charAt(0).toUpperCase() + band.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Fire Button */}
      <button onClick={onFire} className="fire-button">
        FIRE
      </button>
    </div>
  );
};

export default ControlPanel;

