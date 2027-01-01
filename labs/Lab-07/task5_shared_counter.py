"""Lab 07 - Task 5: Shared counter across processes using Value and Lock."""
import multiprocessing


def increment(counter, lock):
    for _ in range(100000):
        with lock:
            counter.value += 1


if __name__ == "__main__":
    counter = multiprocessing.Value("i", 0)
    lock = multiprocessing.Lock()

    p1 = multiprocessing.Process(target=increment, args=(counter, lock))
    p2 = multiprocessing.Process(target=increment, args=(counter, lock))

    p1.start()
    p2.start()
    p1.join()
    p2.join()

    print("Process counter:", counter.value)
