import { profileData } from '../data/dashboardData';

export default function Profile() {
  const initials = profileData.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="profile-page">
      <header className="dashboard-header">
        <h1>Profile</h1>
        <p className="dashboard-subtitle">
          Manage your student details, target role, and interview readiness.
        </p>
      </header>

      {/* Top Identity Card */}
      <section className="profile-hero-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-identity">
          <h2>{profileData.name}</h2>
          <p className="profile-role">{profileData.role}</p>
          <p className="profile-college">{profileData.college}</p>
        </div>
        <span className="profile-track-pill">
          Target: {profileData.targetTrack}
        </span>
      </section>

      {/* Stats Grid */}
      <section className="profile-stats-grid">
        <div className="profile-stat-card">
          <span className="score-mini-label">Interviews Completed</span>
          <strong className="profile-stat-value">
            {profileData.stats.interviewsCompleted}
          </strong>
        </div>
        <div className="profile-stat-card">
          <span className="score-mini-label">Average Score</span>
          <strong className="profile-stat-value accent">
            {profileData.stats.averageScore}%
          </strong>
        </div>
        <div className="profile-stat-card">
          <span className="score-mini-label">Current Streak</span>
          <strong className="profile-stat-value amber">
            {profileData.stats.currentStreak}
          </strong>
        </div>
        <div className="profile-stat-card">
          <span className="score-mini-label">Weakest Area</span>
          <strong className="profile-stat-text low">
            {profileData.stats.weakestArea}
          </strong>
        </div>
      </section>

      {/* Details & Skills */}
      <div className="profile-details-grid">
        <section className="profile-info-card">
          <h3>Account & Links</h3>
          <div className="profile-info-row">
            <span>Target Role</span>
            <strong>{profileData.targetRole}</strong>
          </div>
          <div className="profile-info-row">
            <span>Email</span>
            <strong>{profileData.email}</strong>
          </div>
          <div className="profile-info-row">
            <span>GitHub</span>
            <strong>{profileData.github}</strong>
          </div>
          <div className="profile-info-row">
            <span>LeetCode</span>
            <strong>{profileData.leetcode}</strong>
          </div>
        </section>

        <section className="profile-info-card">
          <h3>Core Skills</h3>
          <div className="profile-skills-list">
            {profileData.skills.map((skill) => (
              <span className="skill-chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
          <div className="profile-strength-box">
            <span className="score-mini-label">Strongest Area</span>
            <strong className="strength-text">
              {profileData.stats.strongestArea}
            </strong>
          </div>
        </section>
      </div>
    </div>
  );
}