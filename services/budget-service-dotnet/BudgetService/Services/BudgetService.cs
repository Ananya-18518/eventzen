using BudgetService.Models;

namespace BudgetService.Services
{
    public class BudgetServiceClass
    {
        private static List<Budget> budgets = new List<Budget>();
        private static List<Expense> expenses = new List<Expense>();

        // Create Budget
        public Budget CreateBudget(Budget budget)
        {
            budget.Id = budgets.Count + 1;
            budget.UsedBudget = 0;
            budgets.Add(budget);
            return budget;
        }

        // Add Expense
        public Expense AddExpense(Expense expense)
        {
            expense.Id = expenses.Count + 1;
            expenses.Add(expense);

            var budget = budgets.FirstOrDefault(b => b.EventId == expense.EventId);
            if (budget != null)
            {
                budget.UsedBudget += expense.Amount;
            }

            return expense;
        }

        // Get Budget by Event
        public Budget GetBudget(int eventId)
        {
            return budgets.FirstOrDefault(b => b.EventId == eventId);
        }
        public List<Budget> GetAllBudgets()
{
    return budgets; // ya DB se fetch
}
    }
}