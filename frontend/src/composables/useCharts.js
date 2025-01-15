import { computed } from 'vue';

const baseColors = [
  '#2563eb',
  '#f97316',
  '#22c55e',
  '#a855f7',
  '#14b8a6',
  '#facc15',
  '#ef4444',
  '#fb7185',
];

const buildDataset = (data, label, overrides = {}) => ({
  label,
  data,
  borderWidth: 2,
  tension: 0.4,
  fill: false,
  ...overrides,
});

export function useCharts() {
  const palette = computed(() => baseColors);

  const incomeExpenseTrend = (trend = []) => {
    const labels = trend.map((point) => point.month);
    const income = trend.map((point) => point.income);
    const expenses = trend.map((point) => point.expenses);

    return {
      labels,
      datasets: [
        buildDataset(income, 'Income', {
          borderColor: '#22c55e',
          backgroundColor: 'rgba(34, 197, 94, 0.15)',
          fill: true,
        }),
        buildDataset(expenses, 'Expenses', {
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.12)',
          fill: true,
        }),
      ],
    };
  };

  const categoryBreakdown = (categories = []) => {
    const labels = categories.map((category) => category.label ?? category.name);
    const data = categories.map((category) => category.amount);
    const backgroundColor = categories.map((category, index) => category.color ?? baseColors[index % baseColors.length]);

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor,
          borderWidth: 0,
        },
      ],
    };
  };

  return {
    palette,
    incomeExpenseTrend,
    categoryBreakdown,
  };
}
