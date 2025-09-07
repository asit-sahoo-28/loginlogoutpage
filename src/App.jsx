import React from 'react'
import { UserProvider } from './context/UserContext'
import Navbar from './assets/components/Navbar/Navbar'
import Dashboard from './assets/components/Dashboard/Dashboard'

const App = () => {
  return (
    <UserProvider>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Dashboard />
        </main>
      </div>
    </UserProvider>
  )
}

export default App
