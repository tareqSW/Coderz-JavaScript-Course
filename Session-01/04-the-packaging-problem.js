function minBoxes(items, largeBoxes, smallBoxes) {
  if (items === 0) {
    return 0;
  }

  let largeBox = (items - (items % 5)) / 5;

  let largeBoxUsed = largeBoxes;

  if (largeBox < largeBoxUsed) {
    largeBoxUsed = largeBox;
  }

  let requiredRemainder = ((items % 3) * 2) % 3;

  let adjustment = (largeBoxUsed - requiredRemainder + 3) % 3;

  let numOfLargeBox = largeBoxUsed - adjustment;

  if (numOfLargeBox < 0) {
    return -1;
  }

  let remainingItems = items - numOfLargeBox * 5;

  let smallUsed = remainingItems / 3;

  if (smallUsed > smallBoxes) {
    return -1;
  }

  return numOfLargeBox + smallUsed;
}

console.log(minBoxes(0, 2, 3));
console.log(minBoxes(15, 3, 5));
console.log(minBoxes(11, 2, 2));
console.log(minBoxes(12, 2, 4));
console.log(minBoxes(14, 3, 3));
console.log(minBoxes(19, 4, 3));
console.log(minBoxes(24, 4, 2));
console.log(minBoxes(25, 2, 6));
console.log(minBoxes(7, 10, 10));
console.log(minBoxes(8, 0, 3));
console.log(minBoxes(30, 3, 6));
console.log(minBoxes(1000000, 199999, 5));
