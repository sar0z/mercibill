namespace InvoiceManager.Models;

public class Client
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string BillingContactName { get; set; } = string.Empty;
    public string BillingContactEmail { get; set; } = string.Empty;
    public decimal DefaultAmount { get; set; }
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
