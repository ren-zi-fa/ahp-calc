import { calculcateCritMatrix, calculateAltMatrix } from "../lib/method";

describe("calculcateCritMatrix", () => {
  it("should compute criteria weights from the normalized matrix", () => {
    // For this matrix, the normalized-column average differs from the
    // row sums of the original matrix.
    const matrix = [
      [1, 3, 5],
      [1 / 3, 1, 2],
      [1 / 5, 1 / 2, 1],
    ];

    const result = calculcateCritMatrix(matrix);

    // Normalized column average: ~ (0.6479, 0.2299, 0.1222)
    // Row sums of original matrix: ~ (0.6413, 0.2375, 0.1211)
    expect(result.weightsCriteria[0]).toBeCloseTo(0.6479, 2);
    expect(result.weightsCriteria[1]).toBeCloseTo(0.2299, 2);
    expect(result.weightsCriteria[2]).toBeCloseTo(0.1222, 2);
  });

  it("should match the normalized-column average for the minimal reproduction", () => {
    const matrix = [
      [1, 3, 5],
      [1 / 3, 1, 3],
      [1 / 5, 1 / 3, 1],
    ];

    const result = calculcateCritMatrix(matrix);

    // Normalized column average: ~ (0.6333, 0.2605, 0.1062)
    expect(result.weightsCriteria[0]).toBeCloseTo(0.6333, 2);
    expect(result.weightsCriteria[1]).toBeCloseTo(0.2605, 2);
    expect(result.weightsCriteria[2]).toBeCloseTo(0.1062, 2);
  });

  it("should keep the same weights for a consistent matrix", () => {
    const matrix = [
      [1, 2, 4],
      [1 / 2, 1, 2],
      [1 / 4, 1 / 2, 1],
    ];

    const result = calculcateCritMatrix(matrix);

    expect(result.weightsCriteria).toEqual([0.571, 0.286, 0.143]);
    expect(result.CR).toBe(0);
  });
});

describe("calculateAltMatrix", () => {
  it("should compute alternative weights from the normalized matrices", () => {
    const matrix = [
      [
        [1, 3, 5],
        [1 / 3, 1, 2],
        [1 / 5, 1 / 2, 1],
      ],
    ];

    const result = calculateAltMatrix(matrix);

    // Normalized-column average: ~ (0.648, 0.230, 0.122)
    // Row sums of the original matrix: ~ (0.641, 0.238, 0.121)
    expect(result.weightAlt[0][0]).toBeCloseTo(0.648, 2);
    expect(result.weightAlt[0][1]).toBeCloseTo(0.23, 2);
    expect(result.weightAlt[0][2]).toBeCloseTo(0.122, 2);
  });
});
