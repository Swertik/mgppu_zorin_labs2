using GuideService.Data;
using GuideService.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GuideService.Controllers;

[ApiController]
[Route("api/guide/[controller]")]
public class GuideController : ControllerBase
{
    private readonly GuideDbContext _context;

    public GuideController(GuideDbContext context)
    {
        _context = context;
    }

    // GET: api/guide/Guide/Categories
    [HttpGet("Categories")]
    public async Task<IActionResult> GetCategories()
    {
        var categories = await _context.GuideCategories.ToListAsync();
        return Ok(categories);
    }

    // GET: api/guide/Guide/Places
    [HttpGet("Places")]
    public async Task<IActionResult> GetPlaces([FromQuery] int? categoryId)
    {
        var query = _context.GuidePlaces.AsQueryable();
        if (categoryId.HasValue)
        {
            query = query.Where(p => p.CategoryId == categoryId.Value);
        }
        var places = await query.ToListAsync();
        return Ok(places);
    }

    // POST: api/guide/Guide/Places
    [HttpPost("Places")]
    public async Task<IActionResult> CreatePlace([FromBody] GuidePlace place)
    {
        place.Id = Guid.NewGuid();
        _context.GuidePlaces.Add(place);
        await _context.SaveChangesAsync();
        return Ok(place);
    }

    // POST: api/guide/Guide/Categories
    [HttpPost("Categories")]
    public async Task<IActionResult> CreateCategory([FromBody] GuideCategory category)
    {
        _context.GuideCategories.Add(category);
        await _context.SaveChangesAsync();
        return Ok(category);
    }
}
