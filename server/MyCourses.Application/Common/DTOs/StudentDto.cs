namespace MyCourses.Application.Common.DTOs;

public class StudentDto
{
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
    public bool IsVip { get; set; }
    public ICollection<EnrollmentDto> Enrollments { get; set; } = new List<EnrollmentDto>();
}
