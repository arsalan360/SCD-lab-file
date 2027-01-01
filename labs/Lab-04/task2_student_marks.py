"""Lab 04 - Task 2: Functional pipeline on student marks using map, filter, reduce."""
from functools import reduce


def main():
    marks = [42, 55, 68, 48, 74, 81, 39, 90, 62, 51]
    print("Original marks:", marks)

    # 1. Curve grades by +5% using map()
    curved_marks = list(map(lambda m: round(min(m * 1.05, 100.0), 2), marks))
    print("Curved marks (+5%):", curved_marks)

    # 2. Extract only passing marks (>= 50) using filter()
    passing_marks = list(filter(lambda m: m >= 50, curved_marks))
    print("Passing marks (>= 50):", passing_marks)

    # 3. Compute the average mark using reduce()
    total_passing = reduce(lambda a, b: a + b, passing_marks, 0)
    average_passing = round(total_passing / len(passing_marks), 2) if passing_marks else 0.0
    print("Average of passing marks:", average_passing)


if __name__ == "__main__":
    main()
