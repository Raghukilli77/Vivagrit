import { useState } from 'react';
import { assessmentsData } from '../data/dashboardData';

const FILTERS = ['All', 'Service-based', 'Product-based', 'Startup'];

export default function Assessments({ onStartAssessment }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredAssessments =
    activeFilter === 'All'
      ? assessmentsData
      : assessmentsData.filter(
          (item) => item.track === activeFilter || item.track === 'All Tracks'
        );

  const getStatusClass = (status) => {
    if (status === 'Completed') return 'status-good';
    if (status === 'Needs Retry') return 'status-low';
    return 'status-muted';
  };

  return (
    <div className="assessments-page">
      <header className="dashboard-header">
        <h1>Assessments</h1>
        <p className="dashboard-subtitle">
          Practice individual rounds, review past scores, and retake weak areas.
        </p>
      </header>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Assessments Grid */}
      <div className="assessments-grid">
        {filteredAssessments.map((item) => (
          <div className="assessment-item-card" key={item.id}>
            <div className="assessment-card-top">
              <span className="assessment-track-badge">{item.track}</span>
              <span className={`assessment-status-badge ${getStatusClass(item.status)}`}>
                {item.status}
              </span>
            </div>

            <h3>{item.title}</h3>
            <p className="assessment-topic">{item.topic}</p>

            <div className="assessment-meta-row">
              <span>{item.questions} questions</span>
              <span>·</span>
              <span>{item.duration}</span>
              <span>·</span>
              <span>{item.difficulty}</span>
            </div>

            <div className="assessment-card-footer">
              <div className="assessment-score-block">
                <span className="score-mini-label">Score</span>
                <strong className="score-mini-value">{item.score}</strong>
              </div>
              <button
                className={
                  item.status === 'Available' ? 'btn-start-interview btn-sm' : 'btn-outline-sm'
                }
                onClick={() => onStartAssessment?.(item)}
              >
                {item.status === 'Completed'
                  ? 'Retake'
                  : item.status === 'Needs Retry'
                  ? 'Retry now'
                  : 'Start'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}