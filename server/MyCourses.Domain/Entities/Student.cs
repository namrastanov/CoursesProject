using MyCourses.Domain.Common;

namespace MyCourses.Domain.Entities;

public class Student: BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
    public bool IsVip { get; set; }
    public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();
}
