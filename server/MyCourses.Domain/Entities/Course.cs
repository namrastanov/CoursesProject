using MyCourses.Domain.Common;

namespace MyCourses.Domain.Entities;

public class Course : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public decimal BasePrice { get; set; }
    public bool IsPremium { get; set; }

    ICollection<Enrollment> Enrollments { get; set; }
}

