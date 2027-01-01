"""Refactored Markdown header parser (Lab 05 Tasks 1 & 2)."""

HEADER_CHAR = "#"
H1_UNDERLINE = "="
H2_UNDERLINE = "-"


def _count_hashes(text: str, start: int) -> int:
    """Count consecutive '#' characters starting at index start."""
    index = start
    while index < len(text) and text[index] == HEADER_CHAR:
        index += 1
    return index - start


def _read_line(text: str, start: int) -> tuple[str, int]:
    """Read characters from start until newline or end of text."""
    index = start
    while index < len(text) and text[index] != "\n":
        index += 1
    return text[start:index], index


def _format_header(title: str, level: int) -> str:
    """Format a Markdown header title using Setext-style underlines."""
    underline_char = H1_UNDERLINE if level == 1 else H2_UNDERLINE
    return f"{title}\n{underline_char * len(title)}"


def parse_markdown_headers(text: str) -> str:
    """Convert level-1 and level-2 ATX headers to underlined headers."""
    result: list[str] = []
    index = 0
    text_length = len(text)

    while index < text_length:
        at_line_start = index == 0 or text[index - 1] == "\n"
        if at_line_start and text[index] == HEADER_CHAR:
            level = _count_hashes(text, index)
            after_hashes = index + level
            is_header = (
                level in (1, 2)
                and after_hashes < text_length
                and text[after_hashes] == " "
            )
            if is_header:
                title, end_index = _read_line(text, after_hashes + 1)
                result.append(_format_header(title, level))
                index = end_index
                continue
        result.append(text[index])
        index += 1

    return "".join(result)


def main() -> None:
    """Run verification checks without relying on assert statements."""
    sample = "# HEADER 1\nSome text\n## Header 2\nMore text\n### Ignored Header"
    expected = (
        "HEADER 1\n========\nSome text\n"
        "Header 2\n--------\nMore text\n### Ignored Header"
    )
    actual = parse_markdown_headers(sample)
    if actual != expected:
        raise ValueError("spec example failed")
    print(actual)
    print("\nAll checks passed")


if __name__ == "__main__":
    main()
