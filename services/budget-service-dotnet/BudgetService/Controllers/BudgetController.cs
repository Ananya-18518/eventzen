using Microsoft.AspNetCore.Mvc;
using BudgetService.Models;
using BudgetService.Services;

namespace BudgetService.Controllers
{
    [ApiController]
    [Route("api/budget")]
    public class BudgetController : ControllerBase
    {
        private readonly BudgetServiceClass service;

        public BudgetController()
        {
            service = new BudgetServiceClass();
        }

        // Create Budget
        [HttpPost]
        public IActionResult createBudget([FromBody] Budget budget)
        {
            var result = service.CreateBudget(budget);
            return Ok(result);
        }

        // Add Expense
        [HttpPost("expense")]
        public IActionResult addExpense([FromBody] Expense expense)
        {
            var result = service.AddExpense(expense);
            return Ok(result);
        }

        // Get Budget
        [HttpGet("{eventId}")]
        public IActionResult getBudget(int eventId)
        {
            var result = service.GetBudget(eventId);
            return Ok(result);
        }

        [HttpGet]
public IActionResult getAllBudgets()
{
    var result = service.GetAllBudgets(); 
    return Ok(result);
}
// UPDATE Budget
[HttpPut("{eventId}")]
public IActionResult updateBudget(int eventId, [FromBody] Budget budget)
{
    var result = service.UpdateBudget(eventId, budget);
    return Ok(result);
}

// DELETE Budget
[HttpDelete("{eventId}")]
public IActionResult deleteBudget(int eventId)
{
    var result = service.DeleteBudget(eventId);
    return Ok(result);
}
    }
}