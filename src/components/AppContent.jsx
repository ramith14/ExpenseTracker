import React, { useState } from 'react'
import { format } from 'date-fns'
import { ChevronLeft, ChevronRight, Plus, LayoutDashboard, Wallet, PieChart, Settings } from 'lucide-react'
import Dashboard from './Dashboard'
import ExpenseManager from './ExpenseManager'
import CategoryManager from './CategoryManager'
import BudgetManager from './BudgetManager'

const AppContent = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'expenses', label: 'Expenses', icon: Wallet },
    { id: 'categories', label: 'Categories', icon: PieChart },
    { id: 'budgets', label: 'Budgets', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Finance Tracker</h1>
          <p className="text-gray-600">Track your expenses and manage your budget</p>
        </header>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 bg-white rounded-xl p-1 shadow-sm mb-8 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Content */}
        <main>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'expenses' && <ExpenseManager />}
          {activeTab === 'categories' && <CategoryManager />}
          {activeTab === 'budgets' && <BudgetManager />}
        </main>
      </div>
    </div>
  )
}

export default AppContent
