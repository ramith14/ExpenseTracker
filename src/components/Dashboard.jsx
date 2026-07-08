import React from 'react'
import { useFinance } from '../context/FinanceContext'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns'
import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const Dashboard = () => {
  const {
    selectedMonth,
    setSelectedMonth,
    getMonthlyExpenses,
    getCategorySpending,
    getTotalSpending,
    categories,
    getBudgetStatus,
  } = useFinance()

  const monthlyExpenses = getMonthlyExpenses()
  const categorySpending = getCategorySpending()
  const totalSpending = getTotalSpending()

  // Prepare chart data
  const pieData = Object.entries(categorySpending).map(([categoryId, amount]) => {
    const category = categories.find(cat => cat.id === parseInt(categoryId))
    return {
      name: category?.name || 'Unknown',
      value: amount,
      color: category?.color || '#6b7280',
    }
  }).sort((a, b) => b.value - a.value)

  // Daily spending data for bar chart
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(selectedMonth),
    end: endOfMonth(selectedMonth),
  })

  const dailySpending = daysInMonth.map(day => {
    const dayExpenses = monthlyExpenses.filter(exp => 
      isSameDay(new Date(exp.date), day)
    )
    return {
      date: format(day, 'dd'),
      amount: dayExpenses.reduce((sum, exp) => sum + exp.amount, 0),
    }
  })

  const handlePreviousMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))
  }

  // Calculate budget overview
  const budgetOverview = categories.map(category => {
    const status = getBudgetStatus(category.id)
    const spending = categorySpending[category.id] || 0
    const budget = status.status !== 'none' ? spending / (status.percentage / 100) : 0
    return {
      ...category,
      spending,
      budget,
      status: status.status,
      percentage: status.percentage,
    }
  }).filter(cat => cat.status !== 'none')

  return (
    <div className="space-y-6">
      {/* Header with Month Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handlePreviousMonth}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-2xl font-bold text-gray-900">
            {format(selectedMonth, 'MMMM yyyy')}
          </h2>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        <button
          onClick={() => setSelectedMonth(new Date())}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Current Month
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Spending</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ${totalSpending.toFixed(2)}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <DollarSign className="text-primary-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Transactions</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {monthlyExpenses.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Categories Used</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {Object.keys(categorySpending).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-500">
              No data to display
            </div>
          )}
        </div>

        {/* Daily Spending Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Spending</h3>
          {dailySpending.some(d => d.amount > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailySpending}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Bar dataKey="amount" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-500">
              No data to display
            </div>
          )}
        </div>
      </div>

      {/* Budget Overview */}
      {budgetOverview.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Overview</h3>
          <div className="space-y-4">
            {budgetOverview.map(item => (
              <div key={item.id}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-medium text-gray-900">{item.name}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    ${item.spending.toFixed(2)} / ${item.budget.toFixed(2)}
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full transition-all ${
                      item.status === 'exceeded' ? 'bg-red-500' :
                      item.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(item.percentage, 100)}%` }}
                  />
                </div>
                <p className={`text-xs mt-1 ${
                  item.status === 'exceeded' ? 'text-red-600' :
                  item.status === 'warning' ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {item.status === 'exceeded' ? 'Budget exceeded!' :
                   item.status === 'warning' ? 'Approaching budget limit' : 'On track'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
        {monthlyExpenses.length > 0 ? (
          <div className="space-y-3">
            {monthlyExpenses.slice(0, 5).map(expense => {
              const category = categories.find(cat => cat.id === expense.categoryId)
              return (
                <div key={expense.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category?.color || '#6b7280' }}
                    />
                    <div>
                      <p className="font-medium text-gray-900">{expense.description}</p>
                      <p className="text-sm text-gray-500">
                        {category?.name || 'Unknown'} • {format(new Date(expense.date), 'MMM dd')}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">${expense.amount.toFixed(2)}</p>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No transactions this month</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
