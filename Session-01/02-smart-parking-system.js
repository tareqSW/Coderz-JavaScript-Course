function clacBasFee(minutes) {
  if (minutes < 0) return null;
  if (!Number.isInteger(minutes)) return null;
  let fee = 0;
  if (minutes < 15) {
    return 0;
  } else {
    for (let i = 16; i <= minutes; i += 15) {
      if (i <= 75) {
        fee = fee + 2;
      } else {
        fee = fee + 3;
      }
    }
    if (fee >= 30) {
      return 30;
    }
    return fee;
  }
}
function calcDiscount(isMember, hasCoupon, fee) {
  let isMemberDiscount = fee * 0.25;
  let hasCouponDiscount = 6;
  if (isMember && hasCoupon) {
    if (isMemberDiscount > hasCouponDiscount) {
      return isMemberDiscount;
    } else {
      return hasCouponDiscount;
    }
  }
  if (isMember) {
    return isMemberDiscount;
  }
  if (hasCoupon) {
    return hasCouponDiscount;
  }
  return 0;
}
function calculateParkingFee(minutes, isMember, hasCoupon) {
  let baseFee = clacBasFee(minutes);
  if (baseFee === null) {
    return null;
  }
  let discount = calcDiscount(isMember, hasCoupon, baseFee);
  let result = baseFee - discount;
  if (result < 0) {
    return 0;
  }
  return result;
}
console.log(calculateParkingFee(15, false, false));
console.log(calculateParkingFee(16, false, false));
console.log(calculateParkingFee(75, false, false));
console.log(calculateParkingFee(76, false, false));
console.log(calculateParkingFee(76, true, false));
console.log(calculateParkingFee(16, false, true));
console.log(calculateParkingFee(90, true, true));
console.log(calculateParkingFee(151, true, true));
console.log(calculateParkingFee(240, false, false));
console.log(calculateParkingFee(240, true, true));
console.log(calculateParkingFee(-10, true, false));
