let todoList = JSON.parse(localStorage.getItem("todoList")) || [];
function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");

  let todoItem = inputElement.value;
  let todoDate = dateElement.value;
  todoList.push({ todoItem, todoDate });
  updateTodoListStorage();
  inputElement.value = "";
  dateElement.value = "";
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector(".todo-container");

  let newHtml = ``;

  // containerElement.innerHTML = "";
  // displayElement.textContent = todoList.join(", ");
  for (let i = 0; i < todoList.length; i++) {
    // let { todoItem, todoDate } = todoList[i];
    // style="display: flex; justify-content: space-between;"
    /* newHtml += `<div style="margin:10px;"><span style="margin-right:10px;">${todoList[i].todoItem}</span> <span  style="margin-right:10px;">${todoList[i].todoDate}</span><button onclick="removeTodo(${i})">X</button> </div>`;*/

    newHtml += `<span style="margin-right:10px;">${todoList[i].todoItem}</span> <span  style="margin-right:10px;">${todoList[i].todoDate}</span><button onclick="removeTodo(${i})"  class="btn-delete">Delete</button> `;
  }
  containerElement.innerHTML = newHtml;
}
displayItems();

function removeTodo(index) {
  todoList.splice(index, 1);
  updateTodoListStorage();
  displayItems();
}

function updateTodoListStorage() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}
