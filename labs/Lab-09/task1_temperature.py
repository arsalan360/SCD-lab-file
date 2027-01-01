"""Lab 09 - Task 1: TDD for Temperature Converter."""
import unittest


def to_celsius(fahrenheit):
    return (fahrenheit - 32) * 5 / 9


def to_fahrenheit(celsius):
    return (celsius * 9 / 5) + 32


class TestTemperature(unittest.TestCase):

    def test_to_celsius(self):
        self.assertAlmostEqual(to_celsius(32), 0)
        self.assertAlmostEqual(to_celsius(212), 100)
        self.assertAlmostEqual(to_celsius(-40), -40)

    def test_to_fahrenheit(self):
        self.assertAlmostEqual(to_fahrenheit(0), 32)
        self.assertAlmostEqual(to_fahrenheit(100), 212)
        self.assertAlmostEqual(to_fahrenheit(-40), -40)

    def test_edge_cases(self):
        self.assertAlmostEqual(to_celsius(0), -17.7777777778)
        self.assertAlmostEqual(to_fahrenheit(-273.15), -459.67)


if __name__ == "__main__":
    unittest.main()
