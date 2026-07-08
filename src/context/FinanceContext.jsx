import React, { createContext, useContext, useState, useEffect } from 'react'
import { startOfMonth, endOfMonth, format } from 'date-fns'

const FinanceContext = createContext()

export const useFinance = () => {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider')
  }
  return context
}

export const FinanceProvider = ({ children }) => {
  // Initialize state from localStorage
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  })

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('categories')
    if (saved) return JSON.parse(saved)
    return [
      { id: 1, name: 'Food & Dining', color: '#ef4444', icon: 'utensils' },
      { id: 2, name: 'Transportation', color: '#f97316', icon: 'car' },
      { id: 3, name: 'Shopping', color: '#eab308', icon: 'shopping-bag' },
      { id: 4, name: 'Entertainment', color: '#22c55e', icon: 'film' },
      { id: 5, name: 'Bills & Utilities', color: '#3b82f6', icon: 'file-text' },
      { id: 6, name: 'Healthcare', color: '#ec4899', icon: 'heart-pulse' },
      { id: 7, name: 'Education', color: '#8b5cf6', icon: 'book' },
      { id: 8, name: 'Other', color: '#6b7280', icon: 'more-horizontal' },
    ]
  })

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('budgets')
    return saved ? JSON.parse(saved) : {}
  })

  const [selectedMonth, setSelectedMonth] = useState(new Date())

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories))
  }, [categories])

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets))
  }, [budgets])

  // Expense operations
  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    }
    setExpenses([...expenses, newExpense])
  }

  const updateExpense = (id, updatedExpense) => {
    setExpenses(expenses.map(exp => 
      exp.id === id ? { ...exp, ...updatedExpense } : exp
    ))
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  // Category operations
  const addCategory = (category) => {
    const newCategory = {
      ...category,
      id: Date.now(),
    }
    setCategories([...categories, newCategory])
  }

  const updateCategory = (id, updatedCategory) => {
    setCategories(categories.map(cat => 
      cat.id === id ? { ...cat, ...updatedCategory } : cat
    ))
  }

  const deleteCategory = (id) => {
    setCategories(categories.filter(cat => cat.id !== id))
  }

  // Budget operations
  const setBudget = (categoryId, amount) => {
    setBudgets(prev => ({
      ...prev,
      [categoryId]: amount,
    }))
  }

  const deleteBudget = (categoryId) => {
    setBudgets(prev => {
      const newBudgets = { ...prev }
      delete newBudgets[categoryId]
      return newBudgets
    })
  }

  // Get expenses for selected month
  const getMonthlyExpenses = () => {
    const start = startOfMonth(selectedMonth)
    const end = endOfMonth(selectedMonth)
    return expenses.filter(exp => {
      const expDate = new Date(exp.date)
      return expDate >= start && expDate <= end
    })
  }

  // Get spending by category for selected month
  const getCategorySpending = () => {
    const monthlyExpenses = getMonthlyExpenses()
    const spending = {}
    monthlyExpenses.forEach(exp => {
      spending[exp.categoryId] = (spending[exp.categoryId] || 0) + exp.amount
    })
    return spending
  }

  // Get total spending for selected month
  const getTotalSpending = () => {
    const monthlyExpenses = getMonthlyExpenses()
    return monthlyExpenses.reduce((total, exp) => total + exp.amount, 0)
  }

  // Check if budget is exceeded
  const getBudgetStatus = (categoryId) => {
    const spending = getCategorySpending()[categoryId] || 0
    const budget = budgets[categoryId]
    if (!budget) return { status: 'none', percentage: 0 }
    const percentage = (spending / budget) * 100
    if (percentage >= 100) return { status: 'exceeded', percentage }
    if (percentage >= 80) return { status: 'warning', percentage }
    return { status: 'ok', percentage }
  }

  const value = {
    expenses,
    categories,
    budgets,
    selectedMonth,
    setSelectedMonth,
    addExpense,
    updateExpense,
    deleteExpense,
    addCategory,
    updateCategory,
    deleteCategory,
    setBudget,
    deleteBudget,
    getMonthlyExpenses,
    getCategorySpending,
    getTotalSpending,
    getBudgetStatus,
  }

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  )
}
