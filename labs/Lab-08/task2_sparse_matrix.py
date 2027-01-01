"""Lab 08 - Task 2: Sparse Matrix ADT (dictionary-of-keys / COO representation)."""


class SparseMatrix:
    def __init__(self, rows, columns):
        self.rows = rows
        self.columns = columns
        self.data = {}

    def set(self, row, column, value):
        if value != 0:
            self.data[(row, column)] = value
        else:
            self.data.pop((row, column), None)

    def get(self, row, column):
        return self.data.get((row, column), 0)

    def transpose(self):
        result = SparseMatrix(self.columns, self.rows)
        for (r, c), v in self.data.items():
            result.set(c, r, v)
        return result

    def add(self, other):
        result = SparseMatrix(self.rows, self.columns)
        result.data = self.data.copy()
        for key, value in other.data.items():
            result.data[key] = result.data.get(key, 0) + value
        return result

    def to_dense(self):
        matrix = [[0] * self.columns for _ in range(self.rows)]
        for (r, c), v in self.data.items():
            matrix[r][c] = v
        return matrix

    def non_zero_count(self):
        return len(self.data)


if __name__ == "__main__":
    s = SparseMatrix(3, 3)
    s.set(0, 1, 5)
    s.set(1, 2, 8)
    s.set(2, 0, 3)

    print("Matrix:", s.to_dense())
    print("Get:", s.get(0, 1))
    print("Transpose:", s.transpose().to_dense())
    print("Non-zero:", s.non_zero_count())
    print("Addition:", s.add(s).to_dense())
