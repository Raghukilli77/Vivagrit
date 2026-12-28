import { useState, useEffect } from 'react';
import '../css/ChartComponent.css';

const SAMPLE_REPORTS = [
  {
    id: 1,
    label: 'Product-based',
    scores: [
      { name: 'DSA', value: 70 },
      { name: 'Code comprehension', value: 45 },
      { name: 'HR', value: 74 },
    ],
    weakArea: 'tracing nested loops',
  },
  {
    id: 2,
    label: 'Service-based',
    scores: [
      { name: 'Aptitude', value: 82 },
      { name: 'Core CS', value: 52 },
      { name: 'Communication', value: 88 },
    ],
    weakArea: 'SQL joins & normalization',
  },
  {
    id: 3,
    label: 'Startup',
    scores: [
      { name: 'Problem Solving', value: 78 },
      { name: 'System Design', value: 41 },
      { name: 'Behavioral', value: 80 },
    ],
    weakArea: 'API pagination & caching',
  },
];

export default function ChartComponent() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SAMPLE_REPORTS.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const report = SAMPLE_REPORTS[activeIndex];

  return (
    <div className="readiness-card">
      <div className="readiness-header">
        <h3>Your readiness</h3>
        <span className="readiness-badge">Sample report · {report.label}</span>
      </div>

      <div className="readiness-metrics">
        {report.scores.map((item) => {
          const isLow = item.value < 60;
          return (
            <div className="metric-row" key={item.name}>
              <div className="metric-label-row">
                <span className="metric-name">{item.name}</span>
                <span className="metric-value">{item.value}%</span>
              </div>
              <div className="metric-track">
                <div
                  className={`metric-fill ${isLow ? 'fill-low' : 'fill-good'}`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="weak-area-box" key={report.id}>
        <strong>Weak area:</strong> {report.weakArea}
      </div>

      <div className="readiness-dots">
        {SAMPLE_REPORTS.map((r, idx) => (
          <button
            key={r.id}
            type="button"
            className={`readiness-dot ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show ${r.label} sample report`}
          />
        ))}
      </div>
    </div>
  );
}
