import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { formatINR } from '../utils/formatCurrency';

/**
 * Custom tooltip for the pie chart.
 */
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const { name, value, payload: entry } = payload[0];

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{name}</p>
      <p className="chart-tooltip__value">{formatINR(value)}</p>
      {entry?.percent !== undefined && (
        <p className="chart-tooltip__percent">{entry.percent.toFixed(1)}% of total</p>
      )}
    </div>
  );
}

/**
 * Pie chart showing Principal vs Total Interest breakdown.
 */
function EMIChart({ chartData, isValid }) {
  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  const enrichedData = chartData.map((item) => ({
    ...item,
    percent: total > 0 ? (item.value / total) * 100 : 0,
  }));

  if (!isValid || total === 0) {
    return (
      <section className="chart-section">
        <h2 className="section-title">Payment Breakdown</h2>
        <div className="chart-placeholder">
          <p>Enter valid loan details to view the breakdown chart.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="chart-section">
      <h2 className="section-title">Payment Breakdown</h2>
      <p className="chart-section__subtitle">Principal Amount vs Total Interest</p>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={enrichedData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={3}
              dataKey="value"
              nameKey="name"
            >
              {enrichedData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="chart-legend-label">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default EMIChart;
