function bestStudySession(durations, availableTime) {
  let min = 0;
  let sumOflessons = 0;
  let start = 0;
  let end = 0;
  for (let i = 0; i < durations.length; i++) {
    let sumOfMin = 0;
    let count = 0;
    for (let j = i; j < durations.length; j++) {
      sumOfMin += durations[j];
      count++;

      if (sumOfMin > availableTime) {
        break;
      }
      if (count > sumOflessons) {
        sumOflessons = count;
        min = sumOfMin;
        start = i + 1;
        end = j + 1;
      } else if (count === sumOflessons) {
        if (sumOfMin > min) {
          min = sumOfMin;
          start = i + 1;
          end = j + 1;
        } else if (sumOfMin === min) {
          if (i + 1 < start) {
            start = i + 1;
            end = j + 1;
          }
        }
      }
    }
  }
  if (sumOflessons === 0) {
    return null;
  }
  return { start: start, end: end, count: sumOflessons, minutes: min };
}
const durations = [20, 10, 15, 5, 25, 10];
const availableTime = 40;
const result = bestStudySession(durations, availableTime);
console.log(result);
