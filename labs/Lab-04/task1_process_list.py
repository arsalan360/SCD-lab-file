"""Lab 04 - Task 1: Higher-order function process_list(func, data)."""


def process_list(func, data):
    """Apply func to every element in data and return a new list."""
    return [func(x) for x in data]


def square(x):
    return x ** 2


def cube(x):
    return x ** 3


def double(x):
    return x * 2


def triple(x):
    return x * 3


def increment(x):
    return x + 1


def half(x):
    return x / 2


def dividing(x):
    return x / x


def modding(x):
    return x % x


if __name__ == "__main__":
    numbers = [1, 2, 3, 4, 5]

    print("Numbers:  ", numbers)
    print("Squares:  ", process_list(square, numbers))
    print("Cubes:    ", process_list(cube, numbers))
    print("Doubles:  ", process_list(double, numbers))
    print("Dividing: ", process_list(dividing, numbers))
    print("Modding:  ", process_list(modding, numbers))
    print("Triples:  ", process_list(triple, numbers))
    print("Increment:", process_list(increment, numbers))
    print("Halves:   ", process_list(half, numbers))
