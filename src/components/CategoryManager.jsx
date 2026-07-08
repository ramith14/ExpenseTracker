import React, { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import { Plus, Edit2, Trash2, X, Palette } from 'lucide-react'

const CATEGORY_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e',
  '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4',
  '#14b8a6', '#84cc16', '#f59e0b', '#6366f1'
]

const CATEGORY_ICONS = [
  'utensils', 'car', 'shopping-bag', 'film',
  'file-text', 'heart-pulse', 'book', 'more-horizontal',
  'home', 'smartphone', 'coffee', 'briefcase'
]

const CategoryManager = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useFinance()
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    color: CATEGORY_COLORS[0],
    icon: CATEGORY_ICONS[0],
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const categoryData = {
      name: formData.name,
      color: formData.color,
      icon: formData.icon,
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, categoryData)
      setEditingCategory(null)
    } else {
      addCategory(categoryData)
    }

    setFormData({
      name: '',
      color: CATEGORY_COLORS[0],
      icon: CATEGORY_ICONS[0],
    })
    setShowForm(false)
  }

  const handleEdit = (category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      color: category.color,
      icon: category.icon,
    })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this category?')) {
      deleteCategory(id)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingCategory(null)
    setFormData({
      name: '',
      color: CATEGORY_COLORS[0],
      icon: CATEGORY_ICONS[0],
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Category Manager</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors shadow-md"
        >
          <Plus size={20} />
          <span>Add Category</span>
        </button>
      </div>

      {/* Category Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {editingCategory ? 'Edit Category' : 'Add New Category'}
                </h3>
                <button
                  onClick={handleCancel}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="Category name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_COLORS.map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData({ ...formData, color })}
                        className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                          formData.color === color ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_ICONS.map(icon => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setFormData({ ...formData, icon })}
                        className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all ${
                          formData.icon === icon
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="text-lg">{icon === 'utensils' ? '🍽️' : 
                          icon === 'car' ? '🚗' :
                          icon === 'shopping-bag' ? '🛍️' :
                          icon === 'film' ? '🎬' :
                          icon === 'file-text' ? '📄' :
                          icon === 'heart-pulse' ? '💓' :
                          icon === 'book' ? '📚' :
                          icon === 'more-horizontal' ? '⋯' :
                          icon === 'home' ? '🏠' :
                          icon === 'smartphone' ? '📱' :
                          icon === 'coffee' ? '☕' : '💼'}</span>
                      </button>
                    ))}
                  </div>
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
                    {editingCategory ? 'Update' : 'Add'} Category
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map(category => (
          <div
            key={category.id}
            className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-lg"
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
                <div>
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => handleEdit(category)}
                  className="p-1.5 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CategoryManager
