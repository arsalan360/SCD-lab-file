"""Lab 07 - Task 3 (Process Creation): Multiprocessing numbers and letters."""
from multiprocessing import Process
import time


def print_numbers():
    for i in range(1, 11):
        print("Number:", i, flush=True)
        time.sleep(0.1)


def print_letters():
    for ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
        print("Letter:", ch, flush=True)
        time.sleep(0.1)


if __name__ == "__main__":
    p1 = Process(target=print_numbers)
    p2 = Process(target=print_letters)

    p1.start()
    p2.start()

    p1.join()
    p2.join()

    print("Both processes finished")
