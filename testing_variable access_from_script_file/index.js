let abc = "abcdefghi";
function myFirstFunction(ab) {
  console.log("hello bhavesh " + ab);
  return "kem cho";
}

function isOdd(no) {
  console.log(no);
  if (no % 2 == 0) {
    return "no is even";
  } else {
    return "no is odd";
  }
}
//Object reference & Destructuring
let ac = { a: 1, b: 2, c: 3 };
var xyz = ac;
xyz.a = 10;
console.log(ac);
console.log(xyz);
let { a, c } = xyz; //destructuring way
console.log(a, c);

//if we changed ac.c then xyz.c will also change because it is a reference
ac.c = 11;
console.log(ac);
console.log(xyz);

//example 2 for object reference
let product = {
  name: "Jeans",
  "delivery-time": "2 days", //// see some weird behaviour
  price: 100,
  size: "L",
  quantity: 2,

  total: function () {
    return this.price * this.quantity;
  },
  //both are same above and below function
  total2: () => {
    return this.price * this.quantity;
  },
};
let copyProduct = product;
console.log(copyProduct["delivery-time"]); // see some weird behaviour
console.log(product);
console.log(copyProduct.total());
copyProduct.size = "M";
copyProduct.quantity = 3;
console.log(product);
copyProduct.size = "S";
copyProduct.quantity = 4;
console.log(product);
copyProduct.size = "regular Fit";
copyProduct.quantity = 5;
console.log(product);
console.log(copyProduct.total());

//Destructuring
let { name, price, quantity, "delivery-time": time } = product;
console.log(name, price, quantity, time);

//this method is used to compare two objects
function isIdenticalProduct(product1, product2) {
  if (typeof product1 !== "object" || typeof product2 !== "object") {
    console.warn("not an object");
    return false;
  }

  if (product1 == product2) {
    return true;
  }

  if (
    product1.name === product2.name &&
    product1.price === product2.price &&
    product1.quantity === product2.quantity &&
    product1.size === product2.size
  ) {
    return true;
  } else {
    return false;
  }
}

let product1 = {
  name: "Jeans",
  "delivery-time": "2 days", // see some weird behaviour
  price: 100,
  size: "L",
  quantity: 2,
};
let product2 = {
  name: "Jeans",
  "delivery-time": "2 days", // see some weird behaviour
  price: 100,
  size: "L",
  quantity: 2,
};
let product3 = {
  name: "Jeans",
  "delivery-time": "2 days", // see some weird behaviour
  price: 1000,
  size: "L",
  quantity: 2,
};
console.log(isIdenticalProduct(product1, ""));
console.log(isIdenticalProduct(product1, product2));
console.log(isIdenticalProduct(product1, product3));

//JS object to JSON conversion
let jsonString = JSON.stringify(product1);
console.log(jsonString);

//JSON to local storage. save data in local storage. only store strings in local storage
// localStorage.setItem("product", jsonString); - used to store

//local storage to JS object. get data from local storage
let retrivedLocalStorageProduct = JSON.parse(localStorage.getItem("product"));
console.log("local storage data", retrivedLocalStorageProduct);

// localStorage.removeItem("product");
// localStorage.clear();
console.log("items", localStorage.getItem("product"));

//JSON to JS object conversion
let jsObject = JSON.parse(jsonString);
console.log(jsObject);

let count = +localStorage.getItem("count") || 0;

function increase() {
  count++;
  localStorage.setItem("count", count);
  console.log("count", count);
}

let myDate = new Date();
console.log(myDate);
console.log("getTime", myDate.getTime());
console.log("getFullYear", myDate.getFullYear());
console.log("getMonth", myDate.getMonth());
console.log("getDate", myDate.getDate());
console.log("getDay", myDate.getDay());
console.log("getHours", myDate.getHours());
console.log("getMinutes", myDate.getMinutes());
console.log("getSeconds", myDate.getSeconds());
console.log("getMilliseconds", myDate.getMilliseconds());
console.log("getTimezoneOffset", myDate.getTimezoneOffset());

const btn = document.getElementById("btn");
btn.textContent = "Clicked!"; // Change text
btn.style.background = "green"; // Style change

btn.style.color = "white";
btn.style.padding = "10px 20px";
btn.style.border = "none";
btn.style.borderRadius = "5px";
btn.style.cursor = "pointer";

btn.addEventListener("click", () => {
  console.log("Button Clicked");
  btn.classList.add("active"); // Add class
  /*
  btn.classList.toggle("active");
  ⭐ You can TOGGLE it (add if missing, remove if present) automatic handle
  */
});

btn.addEventListener("mouseover", () => {
  console.log("Mouse Over");
});

btn.addEventListener("mouseout", () => {
  console.log("Mouse Out");
});

btn.addEventListener("mousemove", () => {
  console.log("Mouse Move");
});

btn.addEventListener("dblclick", () => {
  console.log("Double Click");
  btn.classList.remove("active"); //remove class
});

btn.addEventListener("contextmenu", () => {
  console.log("Right Click");
});

//Location
console.log(document.location);
console.log(document.domain); //deprecate now used  location.hostname
console.log(location.href); // Full URL

console.log(location.hostname); // example.com
console.log(location.pathname); // /about
console.log(location.search); // ?name=bhavesh
console.log(location.hash); // #top

// location.assign("https://google.com");

const url = new URL("https://google.com/search?q=html");

console.log(url.hostname); // google.com
console.log(url.pathname); // /search
console.log(url.search); // ?q=html
console.log(url.protocol); // https:

//this is given user location
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition);
  } else {
    console.log("Geolocation not supported");
  }
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lng = position.coords.longitude;

  console.log(`Your Location: Latitude ${lat}, Longitude ${lng}`);
}

getLocation();
