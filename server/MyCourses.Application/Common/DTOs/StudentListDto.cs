namespace MyCourses.Application.Common.DTOs;

public class StudentListDto
{
    public ICollection<StudentDto> StudentList { get; set; } = new List<StudentDto>();
}
