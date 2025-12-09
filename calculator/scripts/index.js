let currentDisplay = "";
let buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let values = button.textContent;
    if (values == "=") {
      currentDisplay = eval(currentDisplay);
    } else if (values == "C") {
      currentDisplay = "";
    } else {
      currentDisplay += values;
    }
    document.querySelector("#display").value = currentDisplay;
  });
});

//this is also working
// clear - by default querySelector returns first element so here we perform clear
// document.querySelector(".btn").addEventListener("click", () => {
//   console.log("hey");
//   currentDisplay = "";
//   document.querySelector("#display").value = currentDisplay;
// });
