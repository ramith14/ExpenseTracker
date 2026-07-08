import React from 'react'
import { FinanceProvider } from './context/FinanceContext'
import AppContent from './components/AppContent'

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  )
}

export default App
