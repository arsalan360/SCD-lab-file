"""Lab 09 - Task 2: TDD for String Utilities."""
import unittest


class TestStringUtilities(unittest.TestCase):

    def test_reverse_string(self):
        self.assertEqual(reverse_string("hello"), "olleh")
        self.assertEqual(reverse_string("Arsalan"), "nalasrA")
        self.assertEqual(reverse_string(""), "")

    def test_is_palindrome(self):
        self.assertTrue(is_palindrome("madam"))
        self.assertTrue(is_palindrome("level"))
        self.assertFalse(is_palindrome("hello"))

    def test_count_vowels(self):
        self.assertEqual(count_vowels("hello"), 2)
        self.assertEqual(count_vowels("Arsalan"), 3)
        self.assertEqual(count_vowels("education"), 5)
        self.assertEqual(count_vowels("sky"), 0)


def reverse_string(s):
    return s[::-1]


def is_palindrome(s):
    return s == s[::-1]


def count_vowels(s):
    count = 0

    for char in s.lower():
        if char in "aeiou":
            count += 1

    return count


if __name__ == "__main__":
    unittest.main()
