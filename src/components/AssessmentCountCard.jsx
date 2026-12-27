import { useState } from 'react';
import '../css/AssessmentCount.css';
function AssessmentCount() {
  const [completed, setCompleted] = useState(0);

  return (
    <div>
      <h1>{completed}/3</h1>
      <p>Assessments completed</p>
      <div>
        <p>Completed</p>
        <h5>{completed}</h5>
        <p>Remaining</p>
        <h5>{3 - completed}</h5>
      </div>
      <button
        onClick={() => {
          if (completed < 3) {
            setCompleted(completed + 1);
          }
        }}
        disabled={completed >= 3}
      >
        Complete Assessment
      </button>
    </div>
  );
}

export default AssessmentCount;