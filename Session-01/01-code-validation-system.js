function validateCode(code) {
  let valCode = code.trim();
  if (valCode.length !== 8) return "Invalid Format";
  let course = valCode.slice(0, 2);
  if (course !== "JS" && course !== "CS") {
    return "Invalid Format";
  }

  let checkHyphensStart = valCode[2];
  let checkHyphensEnd = valCode[6];
  if (!(checkHyphensStart.includes("-") && checkHyphensEnd.includes("-"))) {
    return "Invalid Format";
  }

  let serial = valCode.slice(3, 6);
  for (let i = 0; i < serial.length; i++) {
    let digit = serial[i];
    if (!Number.isInteger(Number(digit))) {
      return "Invalid Format";
    }
  }
  if (serial === "000") {
    return "Invalid Format";
  }
  if (!Number.isInteger(Number(valCode[7]))) {
    return "Invalid Format";
  }
  let checkDigit = valCode.slice(3, 6);
  let clacNumber =
    Number(checkDigit[0]) * 1 +
    Number(checkDigit[1]) * 2 +
    Number(checkDigit[2]) * 3;
  let finalRes = clacNumber % 10;
  if (finalRes === Number(valCode[7])) {
    return "Valid";
  } else return "Invalid Check Digit";
}
console.log(validateCode("JS-482-6"));
console.log(validateCode("CS-123-4"));
console.log(validateCode("JS-007-1"));
console.log(validateCode("JS-482-9"));
console.log(validateCode("IT-482-6"));
console.log(validateCode("JS-000-0"));
console.log(validateCode("JS-4A2-6"));
console.log(validateCode("js-482-6"));