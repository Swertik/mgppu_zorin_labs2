using HobbyService.Data;
using HobbyService.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HobbyService.Controllers;

[ApiController]
[Route("api/hobby/[controller]")]
public class HobbyController : ControllerBase
{
    private readonly HobbyDbContext _context;

    public HobbyController(HobbyDbContext context)
    {
        _context = context;
    }

    [HttpGet("Events")]
    public async Task<IActionResult> GetEvents()
    {
        var events = await _context.HobbyEvents.OrderBy(e => e.EventDate).ThenBy(e => e.StartTime).ToListAsync();
        return Ok(events);
    }

    [HttpPost("Events")]
    public async Task<IActionResult> CreateEvent([FromBody] HobbyEvent hobbyEvent)
    {
        _context.HobbyEvents.Add(hobbyEvent);
        await _context.SaveChangesAsync();
        return Ok(hobbyEvent);
    }
}
