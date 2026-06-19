using GoalsService.Data;
using GoalsService.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GoalsService.Controllers;

[ApiController]
[Route("api/goals/[controller]")]
public class GoalsController : ControllerBase
{
    private readonly GoalsDbContext _context;

    public GoalsController(GoalsDbContext context)
    {
        _context = context;
    }

    // GET: api/goals/Goals
    [HttpGet]
    public async Task<IActionResult> GetGoals()
    {
        // В будущем здесь будет фильтрация по userId из токена.
        // Для прототипа вернем все.
        var goals = await _context.Notes
            .Include(n => n.Categories)
                .ThenInclude(c => c.Points)
            .ToListAsync();

        return Ok(goals);
    }

    // POST: api/goals/Goals/Note
    [HttpPost("Note")]
    public async Task<IActionResult> CreateNote([FromBody] NoteDto dto)
    {
        var note = new Note
        {
            IdPin = Guid.NewGuid(),
            UserId = Guid.NewGuid(), // Fake for now
            Name = dto.Name,
            Description = dto.Description
        };

        _context.Notes.Add(note);
        await _context.SaveChangesAsync();
        return Ok(note);
    }

    // POST: api/goals/Goals/Category
    [HttpPost("Category")]
    public async Task<IActionResult> CreateCategory([FromBody] CategoryDto dto)
    {
        var category = new GoalCategory
        {
            IdPin = dto.NoteId,
            Name = dto.Name,
            Status = false
        };

        _context.Categories.Add(category);
        await _context.SaveChangesAsync();
        return Ok(category);
    }

    // POST: api/goals/Goals/Point
    [HttpPost("Point")]
    public async Task<IActionResult> CreatePoint([FromBody] PointDto dto)
    {
        var point = new Point
        {
            IdCategory = dto.CategoryId,
            Name = dto.Name,
            Status = false
        };

        _context.Points.Add(point);
        await _context.SaveChangesAsync();
        return Ok(point);
    }

    // PUT: api/goals/Goals/Point/{id}/Toggle
    [HttpPut("Point/{id}/Toggle")]
    public async Task<IActionResult> TogglePoint(int id)
    {
        var point = await _context.Points.FindAsync(id);
        if (point == null) return NotFound();

        point.Status = !point.Status;
        await _context.SaveChangesAsync();
        return Ok(point);
    }

    // DELETE: api/goals/Goals/Note/{id}
    [HttpDelete("Note/{id}")]
    public async Task<IActionResult> DeleteNote(Guid id)
    {
        var note = await _context.Notes.FindAsync(id);
        if (note == null) return NotFound();

        _context.Notes.Remove(note);
        await _context.SaveChangesAsync();
        return Ok(new { message = "Note deleted" });
    }
}

public class NoteDto
{
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}

public class CategoryDto
{
    public Guid NoteId { get; set; }
    public string Name { get; set; } = string.Empty;
}

public class PointDto
{
    public int CategoryId { get; set; }
    public string Name { get; set; } = string.Empty;
}
