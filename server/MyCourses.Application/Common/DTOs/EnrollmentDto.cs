namespace MyCourses.Application.Common.DTOs;

public class EnrollmentDto
{
    public Guid CourseId { get; set; }
    public Guid StudentId { get; set; }
    public decimal Price { get; set; }
    public DateTimeOffset BeginningDateTime { get; set; }
}
