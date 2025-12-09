function doGreeting(name = "Dear") {
  //default value
  let myDate = new Date();
  console.log(myDate);
  let hours = myDate.getHours();
  console.log("hours", hours);
  let heading = document.querySelector("#greeting");
  if (hours > 5 && hours <= 12) heading.textContent = "Good Morning " + name;
  else if (hours > 12 && hours <= 18)
    heading.textContent = "Good Afternoon " + name;
  else heading.textContent = `Good Night ${name}`; //template literal name;
}

doGreeting("bhavesh");

let noOfTimeClicks = localStorage.getItem("count") || 0;
let btn = document.querySelector("#my-button");

if (noOfTimeClicks > 0) {
  setBtnColor();
}

function setBtnColor() {
  btn.textContent = `Button Clicked ${noOfTimeClicks} times`;
  if (noOfTimeClicks % 2 == 0) {
    btn.classList.remove("js-odd");
    btn.classList.add("js-even");
  } else {
    btn.classList.remove("js-even");
    btn.classList.add("js-odd");
  }
}

function buttonPress() {
  noOfTimeClicks++;
  localStorage.setItem("count", noOfTimeClicks);
  setBtnColor();

  //this things also can chnages by css class ->  btn.classList.add("active");
  // if (noOfTimeClicks % 2 == 0) {
  //   btn.style.background = "green"; // Style change
  //   btn.style.color = "white";
  //   btn.style.padding = "10px 20px";
  //   btn.style.border = "none";
  //   btn.style.borderRadius = "5px";
  //   btn.style.cursor = "pointer";
  // } else {
  //   btn.style.background = "red"; // Style change
  //   btn.style.color = "white";
  //   btn.style.padding = "10px 20px";
  //   btn.style.border = "none";
  //   btn.style.borderRadius = "5px";
  //   btn.style.cursor = "pointer";
  // }
}

let nums = [5, 6];
nums.unshift(4);
nums.push(7);

let mydiv = document.querySelector("#mydiv");
mydiv.style.margin = "10px";

let result = document.createElement("p"); // FIXED
result.textContent = nums;

mydiv.appendChild(result);

console.log(nums);

function getElementByPosition(position, arr) {
  return arr[position - 1];
}
console.log(getElementByPosition(1, nums));

let myArray = [1, "bhavesh", null, true, { likes: "100 milion" }, [1, 2, 3], 4];
console.log(myArray);

function arrCopyBySlice(arr) {
  // return arr.slice(); or
  return arr.slice(0, arr.length);
}
console.log(`copy ${arrCopyBySlice(myArray)}`);

let sliceArray = myArray.slice(3); // slice from index 3
console.log(`slice(3) -> ${sliceArray}`);
console.log(
  `after slice 1st postion value (sliceArray[1].likes) -> ${sliceArray[1].likes}`
);

myArray.splice(2, 2); // remove null and true
console.log(`splice(2, 2) -> ${myArray}`);

let multiply = (num1, num2) => {
  return num1 * num2;
};
console.log(`multiplication is ${multiply(2, 3)}`); // console.log(multiply(2, 3));

let printGreeting = () => console.log("namaste");

let runTwice = (callback) => {
  callback();
  callback();
};

runTwice(printGreeting);

let btn1 = document.querySelector(".btn1");
function double_size_btn() {
  if (btn1.classList.contains("js-btn-double")) {
    btn1.classList.remove("js-btn-double");
  } else {
    btn1.classList.add("js-btn-double");
  }
}
btn1.addEventListener("click", () => {
  console.log("clicked");
  setTimeout(double_size_btn, 2000);
});

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
console.log(sum);

let arr2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum2 = 0;
arr2.forEach((item) => {
  sum2 += item;
});
console.log(sum2);

let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum3 = 0;
let rrr = arr3.map((item) => {
  return (sum3 += item);
});

console.log(`arr3 ${arr3}`); // console.log(arr3);
console.log(`rrr sum arr3 ${rrr}`); // console.log(rrr);
console.log(`sum3 of arr3 => ${sum3}`); // console.log(sum3);

let doubled = arr3.map((num) => {
  return num * num;
});
console.log(doubled);
//OR
let doubled2 = arr3.map((num) => num * num);

console.log(doubled2);
