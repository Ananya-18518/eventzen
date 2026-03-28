namespace BudgetService.Models
{
    public class Expense
    {
        public int Id { get; set; }
        public int EventId { get; set; }
        public string Description { get; set; }
        public double Amount { get; set; }
    }
}