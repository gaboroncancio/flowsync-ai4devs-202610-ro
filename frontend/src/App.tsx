import { useState } from 'react'
import SignupForm from './components/SignupForm'
import SignupSuccess from './components/SignupSuccess'
import type { SignupUser } from './api/auth'
import './App.css'

function App() {
  const [user, setUser] = useState<SignupUser | null>(null)

  return (
    <main className="page">
      {user ? <SignupSuccess user={user} /> : <SignupForm onSuccess={setUser} />}
    </main>
  )
}

export default App
