# Lab 05 — Task 3: Static Analysis Commitment

Noted: from now on the static analysis report (**flake8**, **pylint**, **mypy**, and **bandit**) will be attached with every lab code.

## Commands Used

```bash
flake8 <file.py>
pylint <file.py>
mypy --strict <file.py>
bandit <file.py>
```

## Summary of Refactoring Improvements (Tasks 1 & 2)

| File | Flake8 | Pylint | Mypy | Bandit |
| :--- | :--- | :--- | :--- | :--- |
| `project_before.py` -> `project_after.py` | 46 -> 0 issues | 6.53/10 -> 9.93/10 | 1 error -> 0 errors (strict) | 0 -> 0 issues |
| `markdown_before.py` -> `markdown_after.py` | 3 -> 0 issues | 9.45/10 -> 10.00/10 | 0 -> 0 errors (strict) | 1 low (B101) -> 0 issues |
