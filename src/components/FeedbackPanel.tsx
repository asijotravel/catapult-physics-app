import React from "react";
import { ShotResult } from "../types";
import { getBandDisplayName } from "../utils/physics";
import "./FeedbackPanel.css";

interface FeedbackPanelProps {
  lastShot: ShotResult | null;
  shotHistory?: ShotResult[];
}

const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  lastShot,
  shotHistory = [],
}) => {
  const getMassDisplayName = (mass: string): string => {
    return mass.charAt(0).toUpperCase() + mass.slice(1);
  };

  return (
    <div className="feedback-panel">
      <h2>Feedback</h2>

      {lastShot ? (
        <div className="last-shot">
          <h3>Last Shot</h3>
          <div className="shot-details">
            <div className="detail-row">
              <span className="label">Angle:</span>
              <span className="value">{lastShot.angle}°</span>
            </div>
            <div className="detail-row">
              <span className="label">Force:</span>
              <span className="value">{lastShot.force}</span>
            </div>
            <div className="detail-row">
              <span className="label">Mass:</span>
              <span className="value">{getMassDisplayName(lastShot.mass)}</span>
            </div>
            <div className="detail-row">
              <span className="label">Hit Band:</span>
              <span className="value band-value">
                {getBandDisplayName(lastShot.band)}
              </span>
            </div>
            {lastShot.predictedBand !== undefined && (
              <>
                <div className="detail-row">
                  <span className="label">Predicted:</span>
                  <span className="value">
                    {getBandDisplayName(lastShot.predictedBand)}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Prediction:</span>
                  <span
                    className={`value prediction-result ${
                      lastShot.predictionCorrect ? "correct" : "incorrect"
                    }`}
                  >
                    {lastShot.predictionCorrect ? "✓ Correct" : "✗ Incorrect"}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="no-shots">
          <p>No shots fired yet. Adjust settings and click FIRE to start!</p>
        </div>
      )}

      {/* Shot History */}
      {shotHistory.length > 0 && (
        <div className="shot-history">
          <h3>Recent Shots</h3>
          <div className="history-list">
            {shotHistory.slice(0, 5).map((shot, index) => (
              <div key={index} className="history-item">
                <span className="history-band">
                  {getBandDisplayName(shot.band)}
                </span>
                <span className="history-details">
                  {shot.angle}° / {shot.force} / {getMassDisplayName(shot.mass)}
                </span>
                {shot.predictionCorrect !== undefined && (
                  <span
                    className={`history-prediction ${
                      shot.predictionCorrect ? "correct" : "incorrect"
                    }`}
                  >
                    {shot.predictionCorrect ? "✓" : "✗"}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackPanel;

