"""Lab 04 - Task 2: map, filter, and reduce (matching screenshot with syntax fix)."""
from functools import reduce

numbers = [1, 2, 3, 4, 5]

squares = list(map(lambda x: x**1.50, numbers))
print(squares)

evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)

product = reduce(lambda x, y: x * y, numbers)
print(product)
