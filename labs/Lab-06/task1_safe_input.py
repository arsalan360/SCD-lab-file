"""Task 1: safely read a positive integer from user input with retries."""

from typing import Callable, List, Optional


class InvalidIntegerError(Exception):
    """Raised when the input text cannot be converted into an integer."""


class NegativeNumberError(Exception):
    """Raised when a valid integer turns out to be negative."""


def parse_integer(text: str) -> int:
    """Convert text into an int, rejecting strings and negative values."""
    cleaned = text.strip()
    if not cleaned:
        raise InvalidIntegerError("Input cannot be empty.")
    try:
        value = int(cleaned)
    except ValueError as error:
        raise InvalidIntegerError(
            f"'{cleaned}' is not a valid integer."
        ) from error
    if value < 0:
        raise NegativeNumberError("Negative numbers are not allowed.")
    return value


def read_integer(
    prompt: str = "Enter a positive integer: ",
    max_attempts: int = 3,
    input_source: Optional[Callable[[str], str]] = None,
) -> Optional[int]:
    """Ask for an integer up to max_attempts times before giving up."""
    read_line = input_source if input_source is not None else input
    for attempt in range(1, max_attempts + 1):
        raw_text = read_line(prompt)
        try:
            return parse_integer(raw_text)
        except InvalidIntegerError as error:
            print(f"Error: {error}")
            print("Please type digits only, for example 25.")
            print(f"Attempt {attempt} of {max_attempts} failed.")
        except NegativeNumberError as error:
            print(f"Error: {error}")
            print("Please enter zero or a positive number.")
            print(f"Attempt {attempt} of {max_attempts} failed.")
    print("Too many invalid attempts. No valid integer was read.")
    return None


def demo_inputs(values: List[str]) -> Callable[[str], str]:
    """Return a fake input() function that yields values in sequence."""
    iterator = iter(values)

    def fake_input(prompt: str) -> str:
        value = next(iterator)
        print(f"{prompt}{value}")
        return value

    return fake_input


if __name__ == "__main__":
    print("--- Test 1: valid number on the first try ---")
    read_integer(input_source=demo_inputs(["42"]))

    print("\n--- Test 2: string, then negative, then valid ---")
    read_integer(input_source=demo_inputs(["abc", "-7", "25"]))

    print("\n--- Test 3: all three attempts are invalid ---")
    read_integer(input_source=demo_inputs(["hello", "-1", "3.5"]))
