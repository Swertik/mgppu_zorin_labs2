using FinanceService.Data;
using FinanceService.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using MassTransit;
using SharedLibrary.Events;

namespace FinanceService.Controllers;

[ApiController]
[Route("api/finance/[controller]")]
[Authorize]
public class TransactionsController : ControllerBase
{
    private readonly FinanceDbContext _context;
    private readonly IPublishEndpoint _publishEndpoint;

    public TransactionsController(FinanceDbContext context, IPublishEndpoint publishEndpoint)
    {
        _context = context;
        _publishEndpoint = publishEndpoint;
    }

    [HttpGet]
    public async Task<IActionResult> GetTransactions()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var transactions = await _context.Transactions
            .Where(t => t.UserId == Guid.Parse(userId))
            .OrderByDescending(t => t.Date)
            .ToListAsync();

        return Ok(transactions);
    }

    [HttpPost]
    public async Task<IActionResult> CreateTransaction([FromBody] TransactionDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var transaction = new Transaction
        {
            Id = Guid.NewGuid(),
            UserId = Guid.Parse(userId),
            Amount = dto.Amount,
            Description = dto.Description,
            Type = dto.Type,
            Date = DateTime.UtcNow
        };

        _context.Transactions.Add(transaction);
        await _context.SaveChangesAsync();

        // Отправляем событие в RabbitMQ для Главного календаря
        await _publishEndpoint.Publish(new CalendarEventCreated
        {
            EventId = transaction.Id,
            UserId = transaction.UserId,
            Type = "finance",
            Title = transaction.Type == "income" ? "Доход" : "Расход",
            Description = transaction.Description,
            EventDate = transaction.Date
        });

        return Ok(transaction);
    }
}

public class TransactionDto
{
    public decimal Amount { get; set; }
    public string Description { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty; // "income" or "expense"
}
