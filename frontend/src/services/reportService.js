import { TransactionService } from './transactionService';
import { CategoryService } from './categoryService';

const toNumber = (value) => Number.parseFloat(value ?? 0) || 0;

export const ReportService = {
  async spendingByCategory(filters = {}) {
    const query = { ...filters };
    Object.keys(query).forEach((key) => {
      if (query[key] === null || query[key] === '' || query[key] === undefined) {
        delete query[key];
      }
    });

    const [transactions, categories] = await Promise.all([
      TransactionService.list(query),
      CategoryService.list(),
    ]);

    const categoryTotals = new Map();

    (transactions.items ?? []).forEach((transaction) => {
      if (transaction.type !== 'expense') return;
      const categoryId = transaction.category?.id ?? transaction.category_id ?? 'uncategorised';
      const current = categoryTotals.get(categoryId) ?? 0;
      categoryTotals.set(categoryId, current + toNumber(transaction.amount));
    });

    const report = categories.map((category) => ({
      categoryId: category.id,
      label: category.name,
      icon: category.icon,
      color: category.color,
      amount: categoryTotals.get(category.id) ?? 0,
    }));

    const uncategorised = categoryTotals.get('uncategorised');
    if (uncategorised) {
      report.push({
        categoryId: 'uncategorised',
        label: 'Uncategorised',
        color: '#cbd5f5',
        amount: uncategorised,
      });
    }

    return report;
  },

  async exportMonthlyReport(filters = {}) {
    const report = await this.spendingByCategory(filters);

    return {
      generatedAt: new Date().toISOString(),
      categories: report,
    };
  },
};
