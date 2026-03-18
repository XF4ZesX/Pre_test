function flipArray(arr: number[]): number[] {
  const copy = [...arr];
  let left = 0;
  let right = copy.length - 1;

  while (left < right) {
    const temp = copy[left];
    const rightVal = copy[right];

    if (temp !== undefined && rightVal !== undefined) {
      copy[left] = rightVal;
      copy[right] = temp;
    }

    left++;
    right--;
  }

  return copy;
}

function mergeTwoArrays(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    const valA = a[i];
    const valB = b[j];

    if (valA !== undefined && valB !== undefined) {
      if (valA <= valB) {
        result.push(valA);
        i++;
      } else {
        result.push(valB);
        j++;
      }
    }
  }

  while (i < a.length) {
    const valA = a[i];
    if (valA !== undefined) {
      result.push(valA);
    }
    i++;
  }

  while (j < b.length) {
    const valB = b[j];
    if (valB !== undefined) {
      result.push(valB);
    }
    j++;
  }

  return result;
}

export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const c3flipped = flipArray(collection_3);
  const firstMerge = mergeTwoArrays(collection_1, collection_2);
  const finalMerge = mergeTwoArrays(firstMerge, c3flipped);
  return finalMerge;
}