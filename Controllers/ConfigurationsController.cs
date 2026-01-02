using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InvoiceManager.Data;
using InvoiceManager.Models;

namespace InvoiceManager.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ConfigurationsController : ControllerBase
{
    private readonly InvoiceDbContext _context;

    public ConfigurationsController(InvoiceDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AppConfiguration>>> GetConfigurations()
    {
        return await _context.Configurations.ToListAsync();
    }

    [HttpGet("{key}")]
    public async Task<ActionResult<AppConfiguration>> GetConfiguration(string key)
    {
        var config = await _context.Configurations
            .FirstOrDefaultAsync(c => c.Key == key);

        if (config == null)
        {
            return NotFound();
        }

        return config;
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateConfiguration(int id, AppConfiguration configuration)
    {
        if (id != configuration.Id)
        {
            return BadRequest();
        }

        configuration.UpdatedAt = DateTime.UtcNow;
        _context.Entry(configuration).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ConfigurationExists(id))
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

    [HttpGet("defaults")]
    public async Task<ActionResult<object>> GetDefaults()
    {
        var configs = await _context.Configurations.ToListAsync();
        
        return Ok(new
        {
            fromName = configs.FirstOrDefault(c => c.Key == "DefaultFromName")?.Value ?? "John Doe",
            billToName = configs.FirstOrDefault(c => c.Key == "DefaultBillToName")?.Value ?? "Fake Technologies Inc.",
            billToAddress = configs.FirstOrDefault(c => c.Key == "DefaultBillToAddress")?.Value ?? "Fake Address",
            defaultAmount = configs.FirstOrDefault(c => c.Key == "DefaultAmount")?.Value ?? "0.00",
            invoicePrefix = configs.FirstOrDefault(c => c.Key == "InvoiceNumberPrefix")?.Value ?? ""
        });
    }

    [HttpPost("reset-invoice-counter")]
    public async Task<IActionResult> ResetInvoiceCounter()
    {
        var config = await _context.Configurations
            .FirstOrDefaultAsync(c => c.Key == "InvoiceNumberCounter");

        if (config != null)
        {
            config.Value = "1";
            config.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
        }

        return Ok(new { message = "Invoice counter reset successfully" });
    }

    private bool ConfigurationExists(int id)
    {
        return _context.Configurations.Any(e => e.Id == id);
    }
}
