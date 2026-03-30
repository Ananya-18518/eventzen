// using BudgetService.Models;

// namespace BudgetService.Services
// {
//     public class BudgetServiceClass
//     {
//         private static List<Budget> budgets = new List<Budget>();
//         private static List<Expense> expenses = new List<Expense>();

//         // Create Budget
//         public Budget CreateBudget(Budget budget)
//         {
//             budget.Id = budgets.Count + 1;
//             budget.UsedBudget = 0;
//             budgets.Add(budget);
//             return budget;
//         }

//         // Add Expense
//         public Expense AddExpense(Expense expense)
//         {
//             expense.Id = expenses.Count + 1;
//             expenses.Add(expense);

//             var budget = budgets.FirstOrDefault(b => b.EventId == expense.EventId);
//             if (budget != null)
//             {
//                 budget.UsedBudget += expense.Amount;
//             }

//             return expense;
//         }

//         // Get Budget by Event
//         public Budget GetBudget(int eventId)
//         {
//             return budgets.FirstOrDefault(b => b.EventId == eventId);
//         }
//         public List<Budget> GetAllBudgets()
// {
//     return budgets; // ya DB se fetch
// }

//     }
// }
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

        // Get All Budgets
        public List<Budget> GetAllBudgets()
        {
            return budgets;
        }

        // UPDATE
        public string UpdateBudget(int eventId, Budget updatedBudget)
        {
            var budget = budgets.FirstOrDefault(b => b.EventId == eventId);

            if (budget == null)
                return "Budget not found";

            // ✅ FIXED FIELD NAMES
            budget.TotalBudget = updatedBudget.TotalBudget;
            budget.UsedBudget = updatedBudget.UsedBudget;

            return "Budget updated successfully";
        }

        // DELETE
        public string DeleteBudget(int eventId)
        {
            var budget = budgets.FirstOrDefault(b => b.EventId == eventId);

            if (budget == null)
                return "Budget not found";

            budgets.Remove(budget);
            return "Budget deleted successfully";
        }
    }
}