"""Lab 07 - Task 1: Two threads printing messages simultaneously."""
import threading
import time


def print_from_a():
    for i in range(1, 6):
        print(f"Hello from A ({i})")
        time.sleep(0.05)


def print_from_b():
    for i in range(1, 6):
        print(f"Hello from B ({i})")
        time.sleep(0.05)


if __name__ == "__main__":
    t_a = threading.Thread(target=print_from_a, name="Thread-A")
    t_b = threading.Thread(target=print_from_b, name="Thread-B")

    t_a.start()
    t_b.start()

    t_a.join()
    t_b.join()
