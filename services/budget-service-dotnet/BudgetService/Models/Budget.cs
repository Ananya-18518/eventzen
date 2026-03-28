namespace BudgetService.Models
{
    public class Budget
    {
        public int Id { get; set; }
        public int EventId { get; set; }
        public double TotalBudget { get; set; }
        public double UsedBudget { get; set; }
    }
}