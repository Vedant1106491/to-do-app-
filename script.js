$(document).ready(function () {
    function updateList() {
      let list = $("#todo-list");
      list.empty();
      let todos = JSON.parse(localStorage.getItem("todos")) || [];
      todos.forEach((item, index) => {
        list.append(`
          <li>
            ${item}
            <span>
              <button class="edit-btn" data-index="${index}">Edit</button>
              <button class="delete-btn" data-index="${index}">Delete</button>
            </span>
          </li>
        `);
      });
    }
  
    $("#add-btn").click(function () {
      let newItem = $("#new-item").val().trim();
      if (newItem) {
        let todos = JSON.parse(localStorage.getItem("todos")) || [];
        todos.push(newItem);
        localStorage.setItem("todos", JSON.stringify(todos));
        $("#new-item").val("");
        updateList();
      }
    });
  
    $("#todo-list").on("click", ".delete-btn", function () {
      let index = $(this).data("index");
      let todos = JSON.parse(localStorage.getItem("todos")) || [];
      todos.splice(index, 1);
      localStorage.setItem("todos", JSON.stringify(todos));
      updateList();
    });
  
    $("#todo-list").on("click", ".edit-btn", function () {
      let index = $(this).data("index");
      let todos = JSON.parse(localStorage.getItem("todos")) || [];
      let updated = prompt("Edit item:", todos[index]);
      if (updated !== null && updated.trim() !== "") {
        todos[index] = updated.trim();
        localStorage.setItem("todos", JSON.stringify(todos));
        updateList();
      }
    });
  
    updateList();
  });
  