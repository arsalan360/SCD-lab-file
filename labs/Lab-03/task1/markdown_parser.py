"""
Lab 03 - Task 1: Markdown header parser (character-level state machine).

Student : M. Arsalan Usmani (24SP-042-SE)
Course  : CSE-301 Software Construction and Development

Constraints followed: no regex, no .split(), no .startswith();
only loops, conditionals, and basic string indexing.
"""

LINE_START = "LINE_START"      # at the first character of a line
NORMAL_TEXT = "NORMAL_TEXT"    # copying an ordinary line as-is
COUNT_HASHES = "COUNT_HASHES"  # counting consecutive '#' characters
HEADER_TEXT = "HEADER_TEXT"    # collecting header text up to the newline


def repeat_char(char, length):
    """Return `char` repeated `length` times (loop-based underline)."""
    line = ""
    count = 0
    while count < length:
        line += char
        count += 1
    return line


def copy_raw(text, start, end, result):
    """Copy text[start:end] into `result` unchanged, character by character."""
    k = start
    while k < end:
        result.append(text[k])
        k += 1


def trim_trailing_spaces(value):
    """Remove spaces at the end of `value` using indexing only."""
    end = len(value)
    while end > 0 and value[end - 1] == " ":
        end -= 1
    trimmed = ""
    k = 0
    while k < end:
        trimmed += value[k]
        k += 1
    return trimmed


def finish_header(text, hash_start, end, level, header_text, result):
    """Write a finished header line into `result`."""
    header_text = trim_trailing_spaces(header_text)
    if level == 1 and len(header_text) > 0:
        result.append(header_text.upper())
        result.append("\n")
        result.append(repeat_char("=", len(header_text)))
    elif level == 2 and len(header_text) > 0:
        result.append(header_text)
        result.append("\n")
        result.append(repeat_char("-", len(header_text)))
    else:
        copy_raw(text, hash_start, end, result)


def parse_markdown_headers(text):
    """Convert markdown headers to ASCII formatting using character-level parsing."""
    result = []
    i = 0
    text_length = len(text)

    state = LINE_START
    level = 0
    hash_start = 0
    header_text = ""

    while i < text_length:
        ch = text[i]

        if state == LINE_START:
            if ch == "#":
                state = COUNT_HASHES
                level = 0
                hash_start = i
            else:
                result.append(ch)
                i += 1
                if ch != "\n":
                    state = NORMAL_TEXT

        elif state == NORMAL_TEXT:
            result.append(ch)
            i += 1
            if ch == "\n":
                state = LINE_START

        elif state == COUNT_HASHES:
            if ch == "#":
                level += 1
                i += 1
            elif ch == " ":
                header_text = ""
                state = HEADER_TEXT
                i += 1
            else:
                copy_raw(text, hash_start, i, result)
                state = NORMAL_TEXT

        elif state == HEADER_TEXT:
            if ch == "\n":
                finish_header(text, hash_start, i, level, header_text, result)
                result.append("\n")
                state = LINE_START
            elif ch == " " and len(header_text) == 0:
                pass
            else:
                header_text += ch
            i += 1

    if state == COUNT_HASHES:
        copy_raw(text, hash_start, i, result)
    elif state == HEADER_TEXT:
        finish_header(text, hash_start, i, level, header_text, result)

    return "".join(result)


if __name__ == "__main__":
    spec = "# Header 1\nSome text\n## Header 2\nMore text\n### Ignored Header"
    test1 = "# Main Title\nContent here\n## Subsection"
    test2 = "Text before\n# Header in middle\nText after"
    test3 = "### This should remain unchanged"
    test4 = "#### Also unchanged\n# But this gets formatted"
    extra1 = "C# is fun\n#hashtag\n# \nlast"

    expected = {
        "spec": (
            "HEADER 1\n========\nSome text\nHeader 2\n--------\n"
            "More text\n### Ignored Header"
        ),
        "test1": "MAIN TITLE\n==========\nContent here\nSubsection\n----------",
        "test2": "Text before\nHEADER IN MIDDLE\n================\nText after",
        "test3": "### This should remain unchanged",
        "test4": (
            "#### Also unchanged\nBUT THIS GETS FORMATTED\n"
            "======================="
        ),
        "extra1": "C# is fun\n#hashtag\n# \nlast",
    }

    cases = [
        ("spec", spec),
        ("test1", test1),
        ("test2", test2),
        ("test3", test3),
        ("test4", test4),
        ("extra1", extra1),
    ]
    passed = 0
    for name, sample in cases:
        output = parse_markdown_headers(sample)
        print("--- " + name + " ---")
        print(output)
        ok = output == expected[name]
        print("[PASS]" if ok else "[FAIL]", name, "\n")
        if ok:
            passed += 1
    print("Result:", passed, "of", len(cases), "test cases passed")
