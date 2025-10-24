using Microsoft.AspNetCore.Mvc;
using MediatR;
using MyCourses.Application.Common.DTOs;
using MyCourses.Application.Business.Students.Queries;

namespace MyCourses.Web.Controllers;

[ApiController]
[Route("api")]
public class InvoiceController: ControllerBase
{
    private readonly IMediator _mediator;

    public InvoiceController(IMediator mediator)
    {
        _mediator  = mediator;
    }

    [HttpGet("students")]
    public async Task<ActionResult<StudentListDto>> GetStudents()
    {
        var results = await _mediator.Send(new GetStudentsQuery());

        return Ok(results);
    }

}
