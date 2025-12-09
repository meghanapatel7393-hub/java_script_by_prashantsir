// alert("Hello World");
document.querySelector("#btnOne").addEventListener("click", () => {
  alert("Item added");
});
document.querySelector("#btnTwo").addEventListener("click", () => {
  alert("Item added to WISHLIST");
});

let paraClass = document.querySelector(".paraClass");
paraClass.style.color = "green";

let heartIcon = document.querySelector(".heart-icon");
heartIcon.style.color = "red";
heartIcon.style.marginRight = "5px";
