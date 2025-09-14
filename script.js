const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");

const filterAll = document.getElementById("filter-all");
const filterActive = document.getElementById("filter-active");
const filterCompleted = document.getElementById("filter-completed");


function addTask() {
    const task = inputBox.value.trim();
    if (!task) {
        alert("Please write down a task");
        return;
    }
    const li = document.createElement("li");

    li.innerHTML = `
        <label>
            <input type="checkbox">
            <span>${task}</span>
        </label>
        <span class="delete-btn">Delete</span>
        <span class="edit-btn">Edit</span>
    `; 

    listContainer.appendChild(li);
    inputBox.value = "";


    const checkbox = li.querySelector("input");
    const editBtn = li.querySelector(".edit-btn");
    const taskSpan = li.querySelector("span");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("click", function () {
        li.classList.toggle("completed", checkbox.checked);
        updateCounters();
    });

    editBtn.addEventListener("click", function () {
        const update = prompt("Edit task:", taskSpan.textContent);
        if (update !== null) {
            taskSpan.textContent = update;
            li.classList.remove("completed");
            // if the user edits the task, we assume it's not completed anymore
            checkbox.checked = false;
            updateCounters();
        }
    });

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this task?")) {
            li.remove();
            updateCounters();
        }
    });

}

function updateCounters() {
  const completedTasks = document.querySelectorAll(".completed").length;
  const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

  completedCounter.textContent = completedTasks;
  uncompletedCounter.textContent = uncompletedTasks;
}

inputBox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function clearAllTasks() {
    if (confirm("Are you sure you want to clear all tasks?")) {
        listContainer.innerHTML = "";
        updateCounters();
    }
}

filterAll.addEventListener("click", () => {
  const tasks = listContainer.querySelectorAll("li");
  tasks.forEach(li => li.style.display = "block"); 
});

filterActive.addEventListener("click", () => {
  const tasks = listContainer.querySelectorAll("li");
  tasks.forEach(li => {
    li.style.display = li.classList.contains("completed") ? "none" : "block";
  });
});

filterCompleted.addEventListener("click", () => {
  const tasks = listContainer.querySelectorAll("li");
  tasks.forEach(li => {
    li.style.display = li.classList.contains("completed") ? "block" : "none";
  });
});
