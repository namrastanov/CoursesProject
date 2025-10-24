namespace MyCourses.Application.Common.DTOs;

public class InvoicePreviewDto
{
    public Guid StudentId { get; set; }
    public Guid CourseId { get; set; }
    public string Status { get; set; } = string.Empty;
    public decimal BasePrice { get; set; }
    public decimal CalculatedPrice { get; set; }
}
