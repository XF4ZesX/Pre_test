import { merge } from "./mergeFunc";

test("basic merge works", () => {
  const result = merge([1, 3, 5], [2, 4, 6], [9, 7, 0]);
  expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 9]);
});

test("all arrays empty", () => {
  expect(merge([], [], [])).toEqual([]);
});

test("one array is empty", () => {
  const result = merge([1, 3], [], [5, 2]);
  expect(result).toEqual([1, 2, 3, 5]);
});

test("negative numbers", () => {
  const result = merge([-5, 0, 3], [-8, 1], [6, 2, -3]);
  expect(result).toEqual([-8, -5, -3, 0, 1, 2, 3, 6]);
});

test("duplicate numbers", () => {
  const result = merge([1, 2], [2, 3], [3, 2]);
  expect(result).toEqual([1, 2, 2, 2, 3, 3]);
});

test("single item in each array", () => {
  expect(merge([5], [3], [7])).toEqual([3, 5, 7]);
});