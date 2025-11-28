import { useState } from 'react'
import './App.css'

function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const isStepOneValid = name.trim() !== '' && email.trim() !== ''

  const handleNext = (event) => {
    event.preventDefault()
    if (isStepOneValid) {
      setCurrentStep(2)
    }
  }

  const handleBack = () => {
    setCurrentStep(1)
  }

  const handleSubmit = () => {
    alert('Student registered successfully!')
    setName('')
    setEmail('')
    setCurrentStep(1)
  }

  return (
    <div className="app">
      <div className="form-card">
        {currentStep === 2 && (
          <button type="button" className="back-top" onClick={handleBack}>
            ← Back
          </button>
        )}
        <h1>Student Registration</h1>
        <p className="step-indicator">Step {currentStep} of 2</p>

        {currentStep === 1 && (
          <form className="form" onSubmit={handleNext}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter full name"
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter email address"
            />

            <button type="submit" disabled={!isStepOneValid}>
              Next
            </button>
          </form>
        )}

        {currentStep === 2 && (
          <div className="summary">
            <div className="summary-row">
              <span className="summary-label">Name:</span>
              <span>{name}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Email:</span>
              <span>{email}</span>
            </div>

            <div className="button-row">
              <button type="button" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
