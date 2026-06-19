using CalculateService.Data;
using CalculateService.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CalculateService.Controllers;

[ApiController]
[Route("api/calculate/[controller]")]
public class CalculateController : ControllerBase
{
    private readonly CalculateDbContext _context;

    public CalculateController(CalculateDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetResults()
    {
        var results = await _context.CalculateResults.OrderByDescending(r => r.Date).ToListAsync();
        return Ok(results);
    }

    [HttpPost]
    public async Task<IActionResult> CreateResult([FromBody] CalculateResult result)
    {
        result.Date = DateTime.UtcNow;
        _context.CalculateResults.Add(result);
        await _context.SaveChangesAsync();
        return Ok(result);
    }
}
