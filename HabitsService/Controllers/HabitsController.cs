using HabitsService.Data;
using HabitsService.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using MassTransit;
using SharedLibrary.Events;

namespace HabitsService.Controllers;

[ApiController]
[Route("api/habits/[controller]")]
[Authorize]
public class HabitsController : ControllerBase
{
    private readonly HabitsDbContext _context;
    private readonly IPublishEndpoint _publishEndpoint;

    public HabitsController(HabitsDbContext context, IPublishEndpoint publishEndpoint)
    {
        _context = context;
        _publishEndpoint = publishEndpoint;
    }

    [HttpGet]
    public async Task<IActionResult> GetHabits()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var habits = await _context.Habits
            .Where(h => h.UserId == Guid.Parse(userId))
            .ToListAsync();

        return Ok(habits);
    }

    [HttpPost]
    public async Task<IActionResult> CreateHabit([FromBody] HabitDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var habit = new Habit
        {
            UserId = Guid.Parse(userId),
            Name = dto.Name,
            Opisanie = dto.Opisanie,
            Goal = dto.Goal,
            DniNedeli = string.Join(",", dto.DniNedeli),
            Status = false
        };

        _context.Habits.Add(habit);
        await _context.SaveChangesAsync();

        // Отправляем событие в Главный Календарь
        // Создадим события на ближайшие 7 дней для выбранных дней недели
        var today = DateTime.UtcNow.Date;
        for (int i = 0; i < 7; i++)
        {
            var date = today.AddDays(i);
            var dayOfWeek = ((int)date.DayOfWeek == 0) ? 7 : (int)date.DayOfWeek; // 1 = Пн, 7 = Вс
            
            if (dto.DniNedeli.Contains(dayOfWeek))
            {
                await _publishEndpoint.Publish(new CalendarEventCreated
                {
                    EventId = Guid.NewGuid(),
                    UserId = habit.UserId,
                    Type = "habit",
                    Title = habit.Name,
                    Description = habit.Opisanie,
                    EventDate = date
                });
            }
        }

        return Ok(habit);
    }
}

public class HabitDto
{
    public string Name { get; set; } = string.Empty;
    public string Opisanie { get; set; } = string.Empty;
    public int Goal { get; set; }
    public List<int> DniNedeli { get; set; } = new();
}
