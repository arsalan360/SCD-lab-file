"""Lab 07 - Task 4: Compare Thread vs Process execution time."""
import threading
import time
from multiprocessing import Process


def work():
    total = 0
    for i in range(5_000_000):
        total += i


if __name__ == "__main__":
    start = time.time()
    t1 = threading.Thread(target=work)
    t2 = threading.Thread(target=work)
    t1.start()
    t2.start()
    t1.join()
    t2.join()
    print("2 Threads :", round(time.time() - start, 2), "sec")

    start = time.time()
    p1 = Process(target=work)
    p2 = Process(target=work)
    p1.start()
    p2.start()
    p1.join()
    p2.join()
    print("2 Processes:", round(time.time() - start, 2), "sec")
