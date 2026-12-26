
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

function Analytics({ transactions }) {

  // Calculate income
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((total, t) => total + t.amount, 0);

  // Calculate expenses
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((total, t) => total + t.amount, 0);

  // Calculate savings
  const savings = income - expenses;

  // Data for income vs expense bar chart
  const comparisonData = [
    { name: 'Income', amount: income },
    { name: 'Expenses', amount: expenses }
  ];

  // Group expenses by category
  const categoryTotals = {};

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    });

  // Convert category object into chart data
  const categoryData = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value
    })
  );

  const COLORS = [
    '#8884d8',
    '#82ca9d',
    '#ffc658',
    '#ff8042',
    '#0088fe',
    '#ff6699'
  ];

  return (
    <div className="analytics-page">

      <h1>Analytics</h1>
      <p className="subtitle">
        Understand your financial activity.
      </p>

      {/* Summary cards */}

      <section className="analytics-summary">

        <div className="summary-card income-card">
          <h3>Total Income</h3>
          <p>₹{income.toLocaleString('en-IN')}</p>
        </div>

        <div className="summary-card expense-card">
          <h3>Total Expenses</h3>
          <p>₹{expenses.toLocaleString('en-IN')}</p>
        </div>

        <div className="summary-card balance-card">
          <h3>Net Savings</h3>
          <p>₹{savings.toLocaleString('en-IN')}</p>
        </div>

      </section>

      {/* Bar Chart */}

      <section className="analytics-section">

        <h2>Income vs Expenses</h2>

        <div className="chart-container">

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString('en-IN')}`
                }
              />

              <Bar
                dataKey="amount"
                fill="#8884d8"
                radius={[8, 8, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>

        </div>

      </section>

      {/* Doughnut Chart */}

      <section className="analytics-section">

        <h2>Spending by Category</h2>

        {categoryData.length === 0 ? (
          <p>No expenses to display yet.</p>
        ) : (

          <div className="chart-container">

            <ResponsiveContainer width="100%" height={350}>
              <PieChart>

                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={65}
                  paddingAngle={3}
                  label
                >

                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip
                  formatter={(value) =>
                    `₹${Number(value).toLocaleString('en-IN')}`
                  }
                />

                <Legend />

              </PieChart>
            </ResponsiveContainer>

          </div>

        )}

      </section>

    </div>
  );
}

export default Analytics;
