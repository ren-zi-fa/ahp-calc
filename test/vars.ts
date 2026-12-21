const matrixtest: string[][] = [
  ["1", "3", "5", "7", "7"],
  ["1/3", "1", "3", "5", "5"],
  ["1/5", "1/3", "1", "3", "3"],
  ["1/7", "1/5", "1/3", "1", "2"],
  ["1/7", "1/5", "1/3", "1/2", "1"],
];
const sumCrit = [1.819, 4.733, 9.666, 16.5, 18];

const normalizedMatrix = [
  [0.5498, 0.6338, 0.5173, 0.4242, 0.3889],
  [0.1831, 0.2113, 0.3104, 0.303, 0.2778],
  [0.11, 0.0704, 0.1035, 0.1818, 0.1667],
  [0.0786, 0.0423, 0.0345, 0.0606, 0.1111],
  [0.0786, 0.0423, 0.0345, 0.0303, 0.0556],
];

const CI = 0.049;

const CR = 0.044;

const RI = 1.12;

const convertedMatrix = [
  [1, 3, 5, 7, 7],
  [0.333, 1, 3, 5, 5],
  [0.2, 0.333, 1, 3, 3],
  [0.143, 0.2, 0.333, 1, 2],
  [0.143, 0.2, 0.333, 0.5, 1],
];

const lamdaMax = 5.197;

const konsistensi = "🟢 Matriks konsisten (CR ≤ 0.1)";

const n = 5;

const weightsCriteria = [0.5035, 0.2573, 0.1261, 0.0651, 0.048];

export {
  matrixtest,
  CI,
  CR,
  RI,
  convertedMatrix,
  konsistensi,
  lamdaMax,
  n,
  normalizedMatrix,
  sumCrit,
  weightsCriteria,
};
