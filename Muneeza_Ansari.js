1. Store name and age
let name = "Muneeza Ansari";
let age = 23;
console.log(name, age);

2. Even or Odd
let num = 5;
if (num % 2 === 0) console.log("Even");
else console.log("Odd");

3. Positive, Negative or Zero
let n = -3;
if (n > 0) console.log("Positive");
else if (n < 0) console.log("Negative");
else console.log("Zero");

4. Print 1 to 10 (for loop)
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

5. Even numbers 1–50 (while loop)
let i = 2;
while (i <= 50) {
  console.log(i);
  i += 2;
}

6. Array of 5 numbers
let arr = [1,2,3,4,5];
for (let x of arr) console.log(x);

7. Sum of array
let sum = 0;
for (let x of arr) sum += x;
console.log(sum);

8. Largest number in array
let max = arr[0];
for (let x of arr) {
  if (x > max) max = x;
}
console.log(max);

9. Reverse array
console.log(arr.reverse());

10. Function sum
function add(a, b) {
  return a + b;
}
console.log(add(2,3));