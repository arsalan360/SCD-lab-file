"""Main controller for the fault-tolerant student record processor."""

import random
from typing import Any, Dict, List

import primary
import recovery

TOTAL_STUDENTS = 20
TOTAL_MARKS = 500


def build_records() -> List[Dict[str, Any]]:
    """Create 20 student records with stable marks for the demo."""
    # fixed seed keeps the demo marks repeatable; random is not used
    # here for anything security related
    random.seed(7)  # nosec B311
    records = []
    for number in range(1, TOTAL_STUDENTS + 1):
        records.append(
            {
                "id": f"STU-{number:03d}",
                "obtained": random.randint(120, 495),  # nosec B311
                "total": TOTAL_MARKS,
            }
        )
    return records


def main() -> None:
    """Process every record, recovering from primary module failures."""
    records = build_records()
    state = recovery.load_checkpoint()
    if state is None or state.get("total_records") != len(records):
        state = recovery.create_checkpoint(records)

    print(f"Starting run with {len(records)} student records.\n")

    while state["next_index"] < len(records):
        index = state["next_index"]
        record = records[index]
        try:
            result = primary.process_record(record)
        except primary.ProcessingError as error:
            print(f"[Main] Failure detected: {error}")
            restored = recovery.recover()
            if restored is not None:
                state = restored
            continue

        state["results"].append(result)
        state["next_index"] = index + 1
        recovery.save_checkpoint(state)
        print(
            f"[Main] {result['id']}  marks={result['marks']:.0f}  "
            f"percentage={result['percentage']:.2f}%  {result['status']}"
        )

    results = state["results"]
    total = len(results)
    passed = sum(1 for item in results if item["status"] == "Pass")
    failed = total - passed
    average = sum(item["percentage"] for item in results) / total if total else 0.0

    print("\n======== FINAL RESULTS ========")
    print(f"Total students processed : {total}")
    print(f"Passed students          : {passed}")
    print(f"Failed students          : {failed}")
    print(f"Class average            : {average:.2f}%")
    print("===============================\n")
    print(f"All {total} records processed without losing any data.")


if __name__ == "__main__":
    main()
