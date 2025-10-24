using MediatR;
using MyCourses.Application.Common.DTOs;

namespace MyCourses.Application.Business.Students.Queries;

public record InvoicePreviewQuery : IRequest<InvoicePreviewDto>;
