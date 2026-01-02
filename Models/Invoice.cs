namespace InvoiceManager.Models;

public class Invoice
{
    public int Id { get; set; }
    public string InvoiceNumber { get; set; } = string.Empty;
    public DateTime InvoiceDate { get; set; }
    public string BilledMonth { get; set; } = string.Empty;
    public string FromName { get; set; } = string.Empty;
    public int? ClientId { get; set; }
    public string BillToName { get; set; } = string.Empty;
    public string BillToAddress { get; set; } = string.Empty;
    public int? ServiceId { get; set; }
    public string ServiceName { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string AmountInWords { get; set; } = string.Empty;
    public int? BankId { get; set; }
    public DateTime CreatedAt { get; set; }
}
