/**✔ Example: */
let fruits = ["Apple", "Banana", "Orange"];
/**✔ Access values */
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
/**✔ Change value */
fruits[1] = "Mango";
/**✔ Length of array */
console.log(fruits.length); // 3
/**Examples: */
fruits.push("Kiwi"); // Add at end
fruits.pop(); // Remove last
fruits.unshift("Papaya"); // Add at start
fruits.shift(); // Remove first
console.log(fruits);

let myArray = [1, "bhavesh", null, true, { likes: "100 milion" }, [1, 2, 3], 4];
console.log(myArray);
myArray.push("Hello");
console.log("add hello end", myArray);
myArray.pop();
console.log("remove last", myArray);
myArray.push("Heyyy");
console.log("add Heyyy end", myArray);
myArray.unshift("boss");
console.log("add boss start", myArray);
myArray.shift();
console.log("remove first", myArray);

//de-structure array
let [a, b, c, d, e, f, g] = myArray;
console.log("de-structure array", a, b, c, d, e, f, g);

console.log(
  "value from nested array -> is array -> ",
  Array.isArray(myArray[5]),
  " typeof -> ",
  typeof myArray[5],
  "value -> ",
  myArray[5][2]
);
console.log("value from nested object -> ", " value -> ", myArray[4].likes);

myArray.forEach((item) => {
  if (Array.isArray(item)) {
    console.log(item, "→ Array");
  } else if (item === null) {
    console.log(item, "→ Null");
  } else if (typeof item === "object") {
    console.log(item, "→ Object");
  } else {
    console.log(item, "→", typeof item);
  }
});

/**✔ 1 for Loop */
for (let i = 0; i < 5; i++) {
  console.log(i);
}

/**✔ 2 for…of Loop */
for (let fruit of fruits) {
  console.log(fruit);
}

/**⭐ 3) forEach() Loop */
fruits.forEach((fruit) => {
  console.log(fruit);
});

/**⭐ 4) while Loop */
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}
/**⭐ 5) do…while Loop */
let j = 0;

do {
  console.log(j);
  j++;
} while (j < 5);

let k = 1;
switch (k) {
  case 0:
    console.log("case 0");
    break;
  case 1:
    console.log("case 1");
    break;
  default:
    console.log("default");
    break;
}
