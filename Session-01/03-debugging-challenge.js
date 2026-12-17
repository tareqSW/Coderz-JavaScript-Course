/*========================================
 Corrected Function
========================================*/

function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);
  if (points < 0 || points > 100) return null;
  let bonus = 0;
  if (hasBonus) {
    bonus = 5;
  }
  const total = points + bonus;
  if (total >= 90 && solved === 5) {
    return "Finalist";
  }

  if (total >= 60 && solved >= 3) {
    return "Qualified";
  }

  return "Eliminated";
}
console.log(classifyPlayer("85", 5, true));
console.log(classifyPlayer("85", 5, false));
console.log(classifyPlayer("55", 3, true));
console.log(classifyPlayer("55", 3, false));
console.log(classifyPlayer("90", 4, false));
console.log(classifyPlayer("95", 2, false));
console.log(classifyPlayer("100", 5, true));
console.log(classifyPlayer("0", 0, false));
console.log(classifyPlayer("-1", 5, true));
console.log(classifyPlayer("101", 5, false));

/*

Part A – Predict Before Running


Expected output of the original code:

1. Qualified
   Because the bonus variable inside the if block is a new variable.
   The original bonus remains 0.
   Also, pointsText is a String, so the + operator concatenates the values.

2. Eliminated
   undefined
   Because the player does not meet any rank condition.
   console.log prints Eliminated, but the function does not return it.
   Therefore, the function returns undefined.

3. Qualified
   Because the total becomes "550" due to String concatenation.
   The first condition is true because total >= 60 and solved >= 3.

4. Qualified
   Because the range condition uses &&, so 101 is not rejected.
   The total becomes "1010", and the Qualified condition is true.

5. Qualified
   Because the Qualified condition is checked before Finalist.
   The function returns Qualified before checking Finalist.

Expected Console Output:

Qualified
Eliminated
undefined
Qualified
Qualified
Qualified


========================================
Part B – Diagnose the Six Errors
========================================

Error 1 – Logical Operator (Line 3)

Cause:
The logical operator should be || instead of &&.

Effect:
Using && makes the condition always false because the score
cannot be less than 0 and greater than 100 at the same time.
As a result, invalid scores will not return null.

Fix:
Use || to check both conditions.


Error 2 – Variable Scope (Line 6)

Cause:
The let keyword was used again when assigning the bonus value.
This creates a new variable inside the if block instead of
updating the original bonus variable.

Effect:
The original bonus variable keeps its value as 0,
so the bonus points will not be added to the total score.

Fix:
Remove let and assign 5 to the existing variable.


Error 3 – String Concatenation (Line 8)

Cause:
The code uses pointsText instead of points.
The pointsText variable is a String, not a Number.

Effect:
JavaScript will concatenate the values instead of adding
them mathematically. For example, "85" + 5 gives "855"
instead of 90.

Fix:
Use points because it has already been converted to a Number.


Error 4 – Logical Operator (Line 9)

Cause:
The logical operator should be && instead of || because
both conditions must be true to get the Qualified rank.

Effect:
Using || allows a player to get Qualified by meeting only
one condition, even if the other condition is not satisfied.

Fix:
Use && to check both conditions.


Error 5 – Order of Conditions (Lines 9–12)

Cause:
The Qualified condition is checked before the Finalist condition.

Effect:
A player who deserves the Finalist rank may get Qualified first
because the return statement ends the function immediately.

Fix:
Check the Finalist condition first, then check the Qualified condition.


Error 6 – console.log() instead of return (Line 15)

Cause:
The code uses console.log() instead of return when the player
does not qualify for any rank.

Effect:
console.log() only prints the result in the console and does not
return a value from the function. As a result, the function
returns undefined.

Fix:
Use return "Eliminated" to return the result.



*/
