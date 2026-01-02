using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InvoiceManager.Data;
using InvoiceManager.Models;

namespace InvoiceManager.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BanksController : ControllerBase
{
    private readonly InvoiceDbContext _context;

    public BanksController(InvoiceDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Bank>>> GetBanks()
    {
        return await _context.Banks.Where(b => b.IsActive).OrderBy(b => b.Name).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Bank>> GetBank(int id)
    {
        var bank = await _context.Banks.FindAsync(id);

        if (bank == null)
        {
            return NotFound();
        }

        return bank;
    }

    [HttpPost]
    public async Task<ActionResult<Bank>> CreateBank(Bank bank)
    {
        bank.CreatedAt = DateTime.UtcNow;
        bank.UpdatedAt = DateTime.UtcNow;
        bank.IsActive = true;

        _context.Banks.Add(bank);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetBank), new { id = bank.Id }, bank);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateBank(int id, Bank bank)
    {
        if (id != bank.Id)
        {
            return BadRequest();
        }

        bank.UpdatedAt = DateTime.UtcNow;
        _context.Entry(bank).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!BankExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBank(int id)
    {
        var bank = await _context.Banks.FindAsync(id);
        if (bank == null)
        {
            return NotFound();
        }

        bank.IsActive = false;
        bank.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool BankExists(int id)
    {
        return _context.Banks.Any(e => e.Id == id);
    }
}
