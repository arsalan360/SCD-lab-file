"""Lab 07 - Task 2: Named threads printing their name and line number."""
import threading
import time


def worker(action: str):
    name = threading.current_thread().name
    for line_no in range(1, 4):
        print(f"[{name}] Line {line_no}: {action}")
        time.sleep(0.05)


if __name__ == "__main__":
    threads = [
        threading.Thread(target=worker, args=("Reading a file",), name="Reader"),
        threading.Thread(target=worker, args=("Writing a file",), name="Writer"),
        threading.Thread(target=worker, args=("Logging status message",), name="Logger"),
    ]

    for t in threads:
        t.start()
    for t in threads:
        t.join()
