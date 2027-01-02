import { interviewTracks, profileData } from '../data/dashboardData';

export default function DashboardHome({ onStartInterview }) {
  return (
    <div className="dashboard-home">
      <header className="dashboard-header">
        <h1>Hi, {profileData.firstName}</h1>
        <p className="dashboard-subtitle">
          Which company type are you preparing for?
        </p>
      </header>

      <div className="track-grid">
        {interviewTracks.map((track) => (
          <div className="track-card" key={track.id}>
            <h3>{track.title}</h3>
            <div className="track-rounds">
              {track.rounds.map((round, index) => (
                <p key={index}>{round}</p>
              ))}
            </div>
            <button
              className="btn-start-interview"
              onClick={() => onStartInterview?.(track)}
            >
              {track.ctaLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}