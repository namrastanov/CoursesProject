using System.ComponentModel.DataAnnotations;

namespace MyCourses.Application.Common.Enums;

public enum InvoicePreviewStatuses
{
    [Display(Name = "ReturningStudent")]
    ReturningStudent = 1,

    [Display(Name = "VipStudent")]
    VipStudent = 2,

    [Display(Name = "NewStudent")]
    NewStudent = 3,

    [Display(Name = "Under18Student")]
    Under18Student = 4,

    [Display(Name = "HasPreviousEnrollments")]
    HasPreviousEnrollments = 6
}
