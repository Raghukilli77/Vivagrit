
// src/components/AssessmentCard.jsx
import assessments from '../data/assessements';
import '../css/AssessmentCard.css';
export default function AssessmentCard() {
  return (
    <div className="mainblock">
      {assessments.map((item) => (
        <div className="card" key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.topic}</p>
          <p>Difficulty: {item.difficulty}</p>
        </div>
      ))}
    </div>
  );
}