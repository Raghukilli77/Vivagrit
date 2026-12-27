
// src/components/AssessmentCard.jsx
import assessments from '../data/assessements';
import '../css/AssessmentCard.css';

export default function AssessmentCard() {
  return (
    <section id="assessmentcard">
      <div>
        <h4>Available Assessments</h4>
        <h5>{assessments.length}</h5>
      </div>
      <div className="mainblock">
      {assessments.map((item) => (
        <div className="card" key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.topic}</p>
          <p>Difficulty: {item.difficulty}</p>
          <p className={`status-badge ${item.status.toLowerCase()}`}>
            {item.status}
          </p>
        </div>
      ))}
      </div>
      </section>

  );
}