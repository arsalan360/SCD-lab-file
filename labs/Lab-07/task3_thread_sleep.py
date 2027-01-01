"""Lab 07 - Task 3: Thread pause using sleep()."""
import threading
import time


def thread_a():
    for i in range(1, 10):
        print("Thread A prints:", i)
        time.sleep(0.1)


def thread_b():
    for i in range(1, 4):
        print("                Thread B prints:", i)
        time.sleep(0.3)


if __name__ == "__main__":
    a = threading.Thread(target=thread_a)
    b = threading.Thread(target=thread_b)

    a.start()
    b.start()
    a.join()
    b.join()
