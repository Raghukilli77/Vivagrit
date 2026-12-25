// AssessmentCard.jsx
export default function AssessmentCard({ item }) {

  return (
    <div className="card">
      <h2>{item.title}</h2>
      <p>{item.topic}</p>
      <p>Difficulty: {item.difficulty}</p>
    </div>
  );
}




