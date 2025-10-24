namespace MyCourses.Application.Common.Exceptions;

public class PriceCalculationException : Exception
{
    public PriceCalculationException(string message) : base(message) { }
    public PriceCalculationException(string message, Exception innerException) : base(message, innerException) { }
}
