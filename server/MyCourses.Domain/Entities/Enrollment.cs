using MyCourses.Domain.Common;

namespace MyCourses.Domain.Entities;

public class Enrollment: BaseEntity
{
    public Guid CourseId { get; set; }
    public Guid StudentId { get; set; }
    public decimal Price { get; set; }
    public DateTimeOffset BeginningDateTime { get; set; }
}
