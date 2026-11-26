import BioField from './components/BioField.jsx'
import ContactForm from './components/ContactForm.jsx'
import SkillPicker from './components/SkillPicker.jsx'

export default function App() {
  return (
    <main className="page">
      <h1>React Forms: Practice Exercises</h1>
      <p className="muted">Week 13 (Monday), K0126002 Web Programming.</p>

      <section className="card" aria-labelledby="ex1">
        <h2 id="ex1">Exercise 1: Live character counter</h2>
        <BioField />
      </section>

      <section className="card" aria-labelledby="ex2">
        <h2 id="ex2">Exercise 2: Contact form with validation</h2>
        <ContactForm />
      </section>

      <section className="card" aria-labelledby="ex3">
        <h2 id="ex3">Exercise 3: Skills checklist with counter</h2>
        <SkillPicker />
      </section>
    </main>
  )
}
