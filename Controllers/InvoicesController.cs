using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InvoiceManager.Data;
using InvoiceManager.Models;

namespace InvoiceManager.Controllers;

[ApiController]
[Route("api/[controller]")]
public class InvoicesController : ControllerBase
{
    private readonly InvoiceDbContext _context;

    public InvoicesController(InvoiceDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Invoice>>> GetInvoices()
    {
        return await _context.Invoices.OrderByDescending(i => i.CreatedAt).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Invoice>> GetInvoice(int id)
    {
        var invoice = await _context.Invoices.FindAsync(id);

        if (invoice == null)
        {
            return NotFound();
        }

        return invoice;
    }

    [HttpPost]
    public async Task<ActionResult<Invoice>> CreateInvoice(Invoice invoice)
    {
        invoice.CreatedAt = DateTime.UtcNow;
        _context.Invoices.Add(invoice);

        var counterConfig = await _context.Configurations
                .FirstOrDefaultAsync(c => c.Key == "InvoiceNumberCounter");
            var prefixConfig = await _context.Configurations
                .FirstOrDefaultAsync(c => c.Key == "InvoiceNumberPrefix");

            if (counterConfig != null)
            {
                var counter = int.Parse(counterConfig.Value);
                var prefix = prefixConfig?.Value;
                
                // Format invoice number with or without prefix
                if (string.IsNullOrWhiteSpace(prefix))
                {
                    invoice.InvoiceNumber = $"{counter:D2}";
                }
                else
                {
                    invoice.InvoiceNumber = $"{prefix}-{counter:D2}";
                }
                
                // Increment counter and mark as modified
                counterConfig.Value = (counter + 1).ToString();
                counterConfig.UpdatedAt = DateTime.UtcNow;
                _context.Entry(counterConfig).State = EntityState.Modified;
            }
        


        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetInvoice), new { id = invoice.Id }, invoice);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateInvoice(int id, Invoice invoice)
    {
        if (id != invoice.Id)
        {
            return BadRequest();
        }

        _context.Entry(invoice).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!InvoiceExists(id))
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
    public async Task<IActionResult> DeleteInvoice(int id)
    {
        var invoice = await _context.Invoices.FindAsync(id);
        if (invoice == null)
        {
            return NotFound();
        }

        _context.Invoices.Remove(invoice);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpGet("next-number")]
    public async Task<ActionResult<string>> GetNextInvoiceNumber()
    {
        var counterConfig = await _context.Configurations
            .FirstOrDefaultAsync(c => c.Key == "InvoiceNumberCounter");
        var prefixConfig = await _context.Configurations
            .FirstOrDefaultAsync(c => c.Key == "InvoiceNumberPrefix");

        if (counterConfig != null && prefixConfig != null)
        {
            var counter = int.Parse(counterConfig.Value);
            var prefix = prefixConfig.Value;
            
            // Don't include dash if prefix is empty
            if (string.IsNullOrWhiteSpace(prefix))
            {
                return Ok(new { invoiceNumber = $"{counter:D2}" });
            }
            else
            {
                return Ok(new { invoiceNumber = $"{prefix}-{counter:D2}" });
            }
        }

        return Ok(new { invoiceNumber = "01" });
    }

    private bool InvoiceExists(int id)
    {
        return _context.Invoices.Any(e => e.Id == id);
    }
}
