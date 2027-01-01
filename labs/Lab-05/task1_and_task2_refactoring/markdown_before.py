def parse_markdown_headers(text: str) -> str:
    result = []
    i = 0
    text_length = len(text)

    while i < text_length:
        at_line_start = (i == 0 or text[i - 1] == "\n")
        if at_line_start and text[i] == "#":
            j = i
            while j < text_length and text[j] == "#":
                j += 1
            level = j - i
            is_header = (level == 1 or level == 2) and j < text_length and text[j] == " "
            if is_header:
                j += 1
                line_start = j
                while j < text_length and text[j] != "\n":
                    j += 1
                title = text[line_start:j]
                underline = "=" if level == 1 else "-"
                result.append(title + "\n" + underline * len(title))
                i = j
                continue
        result.append(text[i])
        i += 1

    return "".join(result)


if __name__ == "__main__":
    sample = "# HEADER 1\nSome text\n## Header 2\nMore text\n### Ignored Header"
    expected = "HEADER 1\n========\nSome text\nHeader 2\n--------\nMore text\n### Ignored Header"
    assert parse_markdown_headers(sample) == expected
    print(parse_markdown_headers(sample))
    print("\nAll asserts passed")
