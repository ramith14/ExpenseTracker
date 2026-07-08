import React, { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import { Plus, Trash2, X, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react'

const BudgetManager = () => {
  const { categories, budgets, setBudget, deleteBudget, getCategorySpending, getBudgetStatus } = useFinance()
  const [showForm, setShowForm] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [budgetAmount, setBudgetAmount] = useState('')

  const categorySpending = getCategorySpending()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedCategory && budgetAmount) {
      setBudget(parseInt(selectedCategory), parseFloat(budgetAmount))
      setSelectedCategory('')
      setBudgetAmount('')
      setShowForm(false)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedCategory('')
    setBudgetAmount('')
  }

  const availableCategories = categories.filter(cat => !budgets[cat.id])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Budget Manager</h2>
        {availableCategories.length > 0 && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors shadow-md"
          >
            <Plus size={20} />
            <span>Set Budget</span>
          </button>
        )}
      </div>

      {/* Budget Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Set Budget Limit</h3>
                <button
                  onClick={handleCancel}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    required
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select category</option>
                    {availableCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Budget</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={budgetAmount}
                    onChange={(e) => setBudgetAmount(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="0.00"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-md"
                  >
                    Set Budget
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Budget Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Budgets */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Budgets</h3>
          {Object.keys(budgets).length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No budgets set yet</p>
              <p className="text-gray-400 text-sm mt-2">Click "Set Budget" to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {Object.entries(budgets).map(([categoryId, budget]) => {
                const category = categories.find(cat => cat.id === parseInt(categoryId))
                const spending = categorySpending[categoryId] || 0
                const status = getBudgetStatus(parseInt(categoryId))
                const percentage = status.percentage

                return (
                  <div key={categoryId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-lg"
                          style={{ backgroundColor: category?.color || '#6b7280' }}
                        >
                          {category?.icon === 'utensils' ? '🍽️' : 
                           category?.icon === 'car' ? '🚗' :
                           category?.icon === 'shopping-bag' ? '🛍️' :
                           category?.icon === 'film' ? '🎬' :
                           category?.icon === 'file-text' ? '📄' :
                           category?.icon === 'heart-pulse' ? '💓' :
                           category?.icon === 'book' ? '📚' :
                           category?.icon === 'more-horizontal' ? '⋯' :
                           category?.icon === 'home' ? '🏠' :
                           category?.icon === 'smartphone' ? '📱' :
                           category?.icon === 'coffee' ? '☕' : '💼'}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{category?.name || 'Unknown'}</h4>
                          <p className="text-sm text-gray-500">
                            ${spending.toFixed(2)} of ${budget.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteBudget(parseInt(categoryId))}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          status.status === 'exceeded' ? 'bg-red-500' :
                          status.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${
                        status.status === 'exceeded' ? 'text-red-600' :
                        status.status === 'warning' ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {status.status === 'exceeded' ? (
                          <span className="flex items-center space-x-1">
                            <AlertTriangle size={16} />
                            <span>Exceeded by ${(spending - budget).toFixed(2)}</span>
                          </span>
                        ) : status.status === 'warning' ? (
                          <span className="flex items-center space-x-1">
                            <TrendingUp size={16} />
                            <span>{percentage.toFixed(0)}% used</span>
                          </span>
                        ) : (
                          <span className="flex items-center space-x-1">
                            <CheckCircle size={16} />
                            <span>On track - ${(budget - spending).toFixed(2)} remaining</span>
                          </span>
                        )}
                      </span>
                      <span className="text-sm text-gray-500">{percentage.toFixed(0)}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Budget Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Summary</h3>
          {Object.keys(budgets).length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Set budgets to see summary
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Total Budget</span>
                <span className="font-semibold text-gray-900">
                  ${Object.values(budgets).reduce((sum, b) => sum + b, 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Total Spent</span>
                <span className="font-semibold text-gray-900">
                  ${Object.keys(budgets).reduce((sum, catId) => 
                    sum + (categorySpending[catId] || 0), 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Total Remaining</span>
                <span className="font-semibold text-green-600">
                  ${Object.keys(budgets).reduce((sum, catId) => 
                    sum + (budgets[catId] - (categorySpending[catId] || 0)), 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600">Budgets Exceeded</span>
                <span className="font-semibold text-red-600">
                  {Object.keys(budgets).filter(catId => 
                    getBudgetStatus(parseInt(catId)).status === 'exceeded'
                  ).length}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Categories Without Budgets */}
      {availableCategories.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories Without Budgets</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {availableCategories.map(category => (
              <div
                key={category.id}
                className="border border-gray-200 rounded-lg p-4 flex items-center space-x-3 hover:border-primary-300 transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedCategory(category.id.toString())
                  setShowForm(true)
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: category.color }}
                >
                  {category.icon === 'utensils' ? '🍽️' : 
                   category.icon === 'car' ? '🚗' :
                   category.icon === 'shopping-bag' ? '🛍️' :
                   category.icon === 'film' ? '🎬' :
                   category.icon === 'file-text' ? '📄' :
                   category.icon === 'heart-pulse' ? '💓' :
                   category.icon === 'book' ? '📚' :
                   category.icon === 'more-horizontal' ? '⋯' :
                   category.icon === 'home' ? '🏠' :
                   category.icon === 'smartphone' ? '📱' :
                   category.icon === 'coffee' ? '☕' : '💼'}
                </div>
                <span className="font-medium text-gray-900 text-sm">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BudgetManager
