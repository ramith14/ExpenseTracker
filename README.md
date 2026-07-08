# Finance Tracker

A modern personal finance tracking application built with React that helps you record, categorize, and analyze your expenses with visual insights and budget management.

## Features

- **Expense Management**: Add, edit, and delete expenses with descriptions, amounts, categories, and dates
- **Category System**: Pre-built categories with custom colors and icons; create custom categories
- **Monthly Summaries**: View total spending, transaction counts, and category breakdowns by month
- **Visual Analytics**: 
  - Pie chart showing spending distribution by category
  - Bar chart displaying daily spending patterns
- **Budget Tracking**: Set monthly budgets per category with real-time progress monitoring
- **Data Persistence**: All data automatically saved to browser localStorage

## Installation

1. Navigate to the project directory:
```bash
cd finance-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Dashboard
- View monthly spending overview with key statistics
- Navigate between months using the arrow buttons
- See spending by category in the pie chart
- View daily spending patterns in the bar chart
- Check budget status with progress indicators
- Review recent transactions

### Expenses Tab
- Click "Add Expense" to record a new transaction
- Fill in the amount, description, category, and date
- Edit existing expenses by clicking the edit icon
- Delete expenses using the trash icon
- Expenses are sorted by date (newest first)

### Categories Tab
- View all available categories with colors and icons
- Click "Add Category" to create custom categories
- Choose from 12 color options and 12 icon styles
- Edit or delete categories as needed
- Categories are used to organize and analyze expenses

### Budgets Tab
- Set monthly budget limits for each category
- Track spending against budgets with visual progress bars
- Status indicators:
  - 🟢 Green: On track (under 80% of budget)
  - 🟡 Yellow: Warning (80-99% of budget)
  - 🔴 Red: Exceeded (100%+ of budget)
- View overall budget summary with totals
- Remove budgets by clicking the trash icon

## Architecture

### Tech Stack
- **React 18**: UI framework with hooks
- **Vite**: Fast build tool and dev server
- **TailwindCSS**: Utility-first CSS framework
- **Recharts**: Chart library for data visualization
- **date-fns**: Date manipulation and formatting
- **Lucide React**: Icon library

### Project Structure
```
finance-tracker/
├── src/
│   ├── components/
│   │   ├── AppContent.jsx      # Main navigation and layout
│   │   ├── Dashboard.jsx       # Overview with charts and stats
│   │   ├── ExpenseManager.jsx  # Expense CRUD operations
│   │   ├── CategoryManager.jsx # Category management
│   │   └── BudgetManager.jsx   # Budget tracking
│   ├── context/
│   │   └── FinanceContext.jsx # Global state management
│   ├── App.jsx                 # Root component with provider
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

### State Management
The application uses React Context API (`FinanceContext`) for global state management:
- **expenses**: Array of all expense records
- **categories**: Array of category definitions
- **budgets**: Object mapping category IDs to budget limits
- **selectedMonth**: Currently selected month for filtering

All state is automatically persisted to localStorage, so data survives page refreshes.

### Key Functions
- `addExpense()`: Create new expense record
- `updateExpense()`: Modify existing expense
- `deleteExpense()`: Remove expense
- `getMonthlyExpenses()`: Filter expenses by selected month
- `getCategorySpending()`: Calculate spending per category
- `getBudgetStatus()`: Check budget compliance (ok/warning/exceeded)
- `setBudget()`: Set budget limit for a category

## Data Model

### Expense
```javascript
{
  id: number,
  amount: number,
  description: string,
  categoryId: number,
  date: string (ISO format),
  createdAt: string (ISO format)
}
```

### Category
```javascript
{
  id: number,
  name: string,
  color: string (hex),
  icon: string
}
```

### Budget
```javascript
{
  [categoryId]: number (monthly limit)
}
```

## Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## License

MIT
