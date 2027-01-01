"""Lab 08 - Task 2 (Undo/Redo ADT): Two-stack text editor."""


class Editor:
    def __init__(self):
        self.text = ""
        self.undo_stack = []
        self.redo_stack = []

    def write(self, text):
        self.text += text
        self.undo_stack.append(("write", text))
        self.redo_stack.clear()

    def delete(self, n):
        deleted = self.text[-n:] if n > 0 else ""
        self.text = self.text[:-n] if n > 0 else self.text
        self.undo_stack.append(("delete", deleted))
        self.redo_stack.clear()

    def undo(self):
        if self.undo_stack:
            action, value = self.undo_stack.pop()
            if action == "write":
                self.text = self.text[:-len(value)]
            else:
                self.text += value
            self.redo_stack.append((action, value))

    def redo(self):
        if self.redo_stack:
            action, value = self.redo_stack.pop()
            if action == "write":
                self.text += value
            else:
                self.text = self.text[:-len(value)]
            self.undo_stack.append((action, value))


if __name__ == "__main__":
    e = Editor()
    e.write("Muhammad")
    e.write(" Arsalan")
    print(e.text)

    e.undo()
    print("Undo:", e.text)

    e.redo()
    print("Redo:", e.text)

    e.delete(5)
    print("Delete:", e.text)

    e.undo()
    print("Undo Delete:", e.text)
