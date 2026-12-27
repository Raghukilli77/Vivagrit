import './App.css'
import AssessmentCard from './components/AssessmentCard'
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
        <AssessmentCard />
      </section>

     
    </>
  )
}

export default App
