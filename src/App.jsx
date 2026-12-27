import './App.css'
import AssessmentCard from './components/AssessmentCard'
import assessments from './data/assessements'
import AssessmentCount from './components/AssessmentCountCard'


function App() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <h1>Vivagrit</h1>
          <h6>Prepare. Practice. Prove.</h6>
          <p>Smart Interview Preparation & Assessment Platform</p>
        </div>  
      </section>
      <section id="assessmentcount">
        <AssessmentCount />
      </section>
      <section id="main">
        <div className="mainblock">
            {assessments.map((obj) => (
              <AssessmentCard key={obj.id} item={obj} />
            ))}
      </div>
      </section>

     
    </>
  )
}

export default App
