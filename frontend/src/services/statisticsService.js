import { TransactionService } from './transactionService';
import { BudgetService } from './budgetService';

const toNumber = (value) => Number.parseFloat(value ?? 0) || 0;

const summariseTransactions = (transactions) => {
  const summary = {
    income: 0,
    expenses: 0,
    balance: 0,
    byMonth: {},
    recent: [],
  };

  const items = transactions.items ?? [];

  items.forEach((transaction) => {
    const amount = toNumber(transaction.amount);
    const occurredOn = transaction.occurred_on ?? transaction.date ?? '';
    const monthKey = occurredOn?.slice(0, 7);

    if (transaction.type === 'income') {
      summary.income += amount;
    } else {
      summary.expenses += amount;
    }

    if (monthKey) {
      if (!summary.byMonth[monthKey]) {
        summary.byMonth[monthKey] = { income: 0, expenses: 0 };
      }
      if (transaction.type === 'income') {
        summary.byMonth[monthKey].income += amount;
      } else {
        summary.byMonth[monthKey].expenses += amount;
      }
    }
  });

  summary.balance = summary.income - summary.expenses;
  summary.recent = items.slice(0, 5);

  return summary;
};

const summariseBudgets = (response) => {
  const items = response.items ?? [];
  const totalLimit = items.reduce((sum, budget) => sum + toNumber(budget.amount), 0);
  const totalSpent = items.reduce((sum, budget) => {
    const usage = budget?.usage?.spent ?? budget.spent ?? 0;
    return sum + toNumber(usage);
  }, 0);

  return {
    totalLimit,
    totalSpent,
    utilisation: totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0,
  };
};

export const StatisticsService = {
  async fetchOverview() {
    const [transactions, budgets] = await Promise.all([
      TransactionService.list({}),
      BudgetService.list({}),
    ]);

    const transactionsSummary = summariseTransactions(transactions);
    const budgetsSummary = summariseBudgets(budgets);

    const trend = Object.entries(transactionsSummary.byMonth)
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .map(([month, value]) => ({
        month,
        income: value.income,
        expenses: value.expenses,
        balance: value.income - value.expenses,
      }));

    return {
      totals: {
        income: transactionsSummary.income,
        expenses: transactionsSummary.expenses,
        balance: transactionsSummary.balance,
      },
      budgets: {
        limit: budgetsSummary.totalLimit,
        used: budgetsSummary.totalSpent,
        utilisation: budgetsSummary.utilisation,
      },
      trend,
      recentTransactions: transactionsSummary.recent,
    };
  },
};
