"""Task 2: a small library of safe arithmetic operations."""

import math
from typing import Optional, Union

Number = Union[int, float]
Result = Union[int, float, str]


def _number_error(*values: object) -> Optional[str]:
    """Return an error message if any value is not a real number."""
    for value in values:
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            return f"Error: '{value}' is not a valid number"
    return None


def safe_add(first: Number, second: Number) -> Result:
    """Add two numbers."""
    error = _number_error(first, second)
    if error is not None:
        return error
    return first + second


def safe_subtract(first: Number, second: Number) -> Result:
    """Subtract second from first."""
    error = _number_error(first, second)
    if error is not None:
        return error
    return first - second


def safe_multiply(first: Number, second: Number) -> Result:
    """Multiply two numbers."""
    error = _number_error(first, second)
    if error is not None:
        return error
    return first * second


def safe_divide(first: Number, second: Number) -> Result:
    """Divide first by second, guarding against division by zero."""
    error = _number_error(first, second)
    if error is not None:
        return error
    try:
        return first / second
    except ZeroDivisionError:
        return "Error: Cannot divide by zero"


def safe_floor_divide(first: Number, second: Number) -> Result:
    """Perform floor division, guarding against division by zero."""
    error = _number_error(first, second)
    if error is not None:
        return error
    try:
        return first // second
    except ZeroDivisionError:
        return "Error: Cannot divide by zero"


def safe_modulus(first: Number, second: Number) -> Result:
    """Calculate modulus, guarding against a zero divisor."""
    error = _number_error(first, second)
    if error is not None:
        return error
    try:
        return first % second
    except ZeroDivisionError:
        return "Error: Cannot calculate modulus with a zero divisor"


def safe_power(base: Number, exponent: Number) -> Result:
    """Raise base to exponent, catching overflow and underflow."""
    error = _number_error(base, exponent)
    if error is not None:
        return error
    try:
        value = math.pow(float(base), float(exponent))
    except OverflowError:
        return "Error: Result is too large (overflow)"
    except ValueError:
        return "Error: Invalid power operation"
    if value == 0.0 and base != 0 and exponent < 0:
        return "Error: Result is too small (underflow)"
    if isinstance(base, int) and isinstance(exponent, int) and exponent >= 0:
        return int(value)
    return value


def safe_sqrt(value: Number) -> Result:
    """Return the square root of a non-negative number."""
    error = _number_error(value)
    if error is not None:
        return error
    if value < 0:
        return "Error: Cannot take square root of negative number"
    return math.sqrt(value)


def safe_log(value: Number, base: Number = math.e) -> Result:
    """Return the logarithm of value with the given base."""
    error = _number_error(value, base)
    if error is not None:
        return error
    if value <= 0:
        return "Error: Cannot take logarithm of zero or negative number"
    if base <= 0 or base == 1:
        return "Error: Invalid logarithm base"
    return math.log(value, base)


def safe_factorial(value: int) -> Result:
    """Return the factorial of a non-negative integer."""
    if isinstance(value, bool) or not isinstance(value, int):
        return "Error: Factorial only accepts a non-negative integer"
    if value < 0:
        return "Error: Factorial is not defined for negative numbers"
    return math.factorial(value)


def safe_average(*values: Number) -> Result:
    """Return the arithmetic mean of one or more numbers."""
    if not values:
        return "Error: At least one number is required"
    error = _number_error(*values)
    if error is not None:
        return error
    return sum(values) / len(values)


def safe_percentage(obtained: Number, total: Number) -> Result:
    """Calculate percentage obtained out of total."""
    error = _number_error(obtained, total)
    if error is not None:
        return error
    if total == 0:
        return "Error: Total marks cannot be zero"
    return (obtained / total) * 100


if __name__ == "__main__":
    print("---- Normal cases ----")
    print("safe_add(12, 8)             ->", safe_add(12, 8))
    print("safe_subtract(12, 8)        ->", safe_subtract(12, 8))
    print("safe_multiply(12, 8)        ->", safe_multiply(12, 8))
    print("safe_divide(12, 8)          ->", safe_divide(12, 8))
    print("safe_floor_divide(12, 8)    ->", safe_floor_divide(12, 8))
    print("safe_modulus(12, 8)         ->", safe_modulus(12, 8))
    print("safe_power(2, 10)           ->", safe_power(2, 10))
    print("safe_sqrt(144)              ->", safe_sqrt(144))
    print("safe_log(100, 10)           ->", safe_log(100, 10))
    print("safe_factorial(6)           ->", safe_factorial(6))
    print("safe_average(70, 80, 90)    ->", safe_average(70, 80, 90))
    print("safe_percentage(45, 50)     ->", safe_percentage(45, 50))

    print("\n---- Error cases ----")
    print("safe_divide(10, 0)          ->", safe_divide(10, 0))
    print("safe_sqrt(-4)               ->", safe_sqrt(-4))
    print(
        "safe_add('10', 5)           ->",
        safe_add("10", 5),  # type: ignore[arg-type]
    )
    print("safe_power(10, 400)         ->", safe_power(10, 400))
    print("safe_power(10, -400)        ->", safe_power(10, -400))
    print("safe_modulus(10, 0)         ->", safe_modulus(10, 0))
    print("safe_log(0)                 ->", safe_log(0))
    print("safe_factorial(-3)          ->", safe_factorial(-3))
    print(
        "safe_factorial(3.5)         ->",
        safe_factorial(3.5),  # type: ignore[arg-type]
    )
    print("safe_percentage(45, 0)      ->", safe_percentage(45, 0))
    print("safe_average()              ->", safe_average())
