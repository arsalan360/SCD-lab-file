"""Lab 09 - Task 3: TDD for BankAccount class."""
import unittest


class TestBankAccount(unittest.TestCase):

    def setUp(self):
        self.account = BankAccount()

    def test_initial_balance(self):
        self.assertEqual(self.account.get_balance(), 0)

    def test_deposit(self):
        self.account.deposit(1000)
        self.assertEqual(self.account.get_balance(), 1000)

    def test_withdraw(self):
        self.account.deposit(1000)
        self.account.withdraw(300)
        self.assertEqual(self.account.get_balance(), 700)

    def test_invalid_deposit(self):
        self.account.deposit(-500)
        self.assertEqual(self.account.get_balance(), 0)

    def test_invalid_withdraw(self):
        self.account.withdraw(500)
        self.assertEqual(self.account.get_balance(), 0)

    def test_zero_amount(self):
        self.account.deposit(0)
        self.account.withdraw(0)
        self.assertEqual(self.account.get_balance(), 0)


class BankAccount:

    def __init__(self):
        self.balance = 0

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount

    def withdraw(self, amount):
        if amount > 0 and amount <= self.balance:
            self.balance -= amount

    def get_balance(self):
        return self.balance


if __name__ == "__main__":
    unittest.main()
