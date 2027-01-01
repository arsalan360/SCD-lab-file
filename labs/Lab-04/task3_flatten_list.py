"""Lab 04 - Task 3: Recursive flatten_list() function."""


def flatten_list(nested_list):
    flat_list = []

    for item in nested_list:
        if isinstance(item, list):
            flat_list.extend(flatten_list(item))
        else:
            flat_list.append(item)

    return flat_list


if __name__ == "__main__":
    numbers = [1, [2, [3, 4], 5]]
    result = flatten_list(numbers)
    print(result)
