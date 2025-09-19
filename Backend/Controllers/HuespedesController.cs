
using HotelApi.Data;
using HotelApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HotelApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HuespedesController : ControllerBase
{
    private readonly HotelContext _ctx;
    public HuespedesController(HotelContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Huesped>>> GetAll() =>
        await _ctx.Huespedes.AsNoTracking().ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Huesped>> Get(int id)
    {
        var found = await _ctx.Huespedes.FindAsync(id);
        return found is null ? NotFound() : Ok(found);
    }

    [HttpPost]
    public async Task<ActionResult<Huesped>> Create(Huesped g)
    {
        _ctx.Huespedes.Add(g);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = g.HuespedId }, g);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, Huesped g)
    {
        if (id != g.HuespedId) return BadRequest();
        _ctx.Entry(g).State = EntityState.Modified;
        await _ctx.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var found = await _ctx.Huespedes.FindAsync(id);
        if (found is null) return NotFound();
        _ctx.Huespedes.Remove(found);
        await _ctx.SaveChangesAsync();
        return NoContent();
    }
}
