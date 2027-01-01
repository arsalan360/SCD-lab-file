"""Lab 09 - Task 4: TDD for ShoppingCart class."""
import unittest


class TestShoppingCart(unittest.TestCase):

    def setUp(self):
        self.cart = ShoppingCart()

    def test_add_item(self):
        self.cart.add_item("Laptop", 50000, 2)
        self.assertEqual(self.cart.get_total(), 100000)
        self.assertEqual(self.cart.get_item_count(), 2)

    def test_remove_item(self):
        self.cart.add_item("Mouse", 1000, 2)
        self.cart.remove_item("Mouse")
        self.assertEqual(self.cart.get_item_count(), 0)

    def test_invalid_item(self):
        self.cart.add_item("Phone", -1000, 1)
        self.cart.add_item("Book", 500, 0)
        self.assertEqual(self.cart.get_item_count(), 0)

    def test_same_product(self):
        self.cart.add_item("Mouse", 1000, 2)
        self.cart.add_item("Mouse", 1000, 3)
        self.assertEqual(self.cart.get_item_count(), 5)

    def test_discount(self):
        self.cart.add_item("Laptop", 50000, 1)
        self.cart.apply_discount(10)
        self.assertEqual(self.cart.get_total(), 45000)

    def test_invalid_discount(self):
        self.cart.add_item("Laptop", 50000, 1)
        self.cart.apply_discount(150)
        self.assertEqual(self.cart.get_total(), 50000)

    def test_remove_nonexistent(self):
        self.cart.remove_item("Phone")
        self.assertEqual(self.cart.get_item_count(), 0)


class ShoppingCart:

    def __init__(self):
        self.items = {}
        self.discount = 0

    def add_item(self, name, price, quantity):
        if price > 0 and quantity > 0:
            if name in self.items:
                self.items[name]["quantity"] += quantity
                self.items[name]["price"] = price
            else:
                self.items[name] = {
                    "price": price,
                    "quantity": quantity,
                }

    def remove_item(self, name):
        if name in self.items:
            del self.items[name]

    def get_total(self):
        total = 0

        for item in self.items.values():
            total += item["price"] * item["quantity"]

        return total - (total * self.discount / 100)

    def get_item_count(self):
        count = 0

        for item in self.items.values():
            count += item["quantity"]

        return count

    def apply_discount(self, percentage):
        if 0 <= percentage <= 100:
            self.discount = percentage


if __name__ == "__main__":
    unittest.main()
