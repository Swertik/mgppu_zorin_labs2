using MacrosService.Data;
using MacrosService.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MacrosService.Controllers;

[ApiController]
[Route("api/macros/[controller]")]
public class MacrosController : ControllerBase
{
    private readonly MacrosDbContext _context;

    public MacrosController(MacrosDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetMacros()
    {
        var macros = await _context.Macros.OrderByDescending(m => m.Date).ToListAsync();
        return Ok(macros);
    }

    [HttpPost]
    public async Task<IActionResult> CreateMacro([FromBody] Macro macro)
    {
        macro.Date = DateTime.UtcNow;
        _context.Macros.Add(macro);
        await _context.SaveChangesAsync();
        return Ok(macro);
    }
}
