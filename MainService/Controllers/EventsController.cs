using MainService.Data;
using MainService.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace MainService.Controllers;

[ApiController]
[Route("api/main/[controller]")]
[Authorize]
public class EventsController : ControllerBase
{
    private readonly MainDbContext _context;

    public EventsController(MainDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetEvents()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var events = await _context.MainEvents
            .Where(e => e.UserId == Guid.Parse(userId))
            .OrderBy(e => e.Date)
            .ToListAsync();

        return Ok(events);
    }
}
