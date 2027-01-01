"""Lab 08 - Task 1: Dense Matrix ADT."""


class Matrix:
    def __init__(self, rows, columns, fill_value=0):
        self.rows = rows
        self.columns = columns
        self.data = [[fill_value] * columns for _ in range(rows)]

    def get(self, row, column):
        return self.data[row][column]

    def set(self, row, column, value):
        self.data[row][column] = value

    def add(self, other):
        result = Matrix(self.rows, self.columns)
        for i in range(self.rows):
            for j in range(self.columns):
                result.data[i][j] = self.data[i][j] + other.data[i][j]
        return result

    def multiply(self, other):
        result = Matrix(self.rows, other.columns)
        for i in range(self.rows):
            for j in range(other.columns):
                for k in range(self.columns):
                    result.data[i][j] += self.data[i][k] * other.data[k][j]
        return result

    def transpose(self):
        result = Matrix(self.columns, self.rows)
        for i in range(self.rows):
            for j in range(self.columns):
                result.data[j][i] = self.data[i][j]
        return result

    def display(self):
        for row in self.data:
            print(row)


if __name__ == "__main__":
    A = Matrix(2, 2)
    A.set(0, 0, 1)
    A.set(0, 1, 2)
    A.set(1, 0, 3)
    A.set(1, 1, 4)

    B = Matrix(2, 2, 2)

    print("Matrix A:")
    A.display()

    print("Addition:")
    A.add(B).display()

    print("Multiplication:")
    A.multiply(B).display()

    print("Transpose:")
    A.transpose().display()
