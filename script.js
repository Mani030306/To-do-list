const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
    taskCount.textContent = `${tasks.length} Tasks`;
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(currentFilter === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <input type="checkbox"
                    ${task.completed ? "checked" : ""}
                    data-id="${task.id}"
                    class="toggle">

                <button class="edit"
                    data-id="${task.id}">
                    Edit
                </button>

                <button class="delete"
                    data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateCount();
}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

taskList.addEventListener("click", (e) => {

    const id = Number(e.target.dataset.id);

    if(e.target.classList.contains("delete")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
    }

    if(e.target.classList.contains("edit")){

        const task = tasks.find(task => task.id === id);

        const newText = prompt(
            "Edit Task",
            task.text
        );

        if(newText){

            task.text = newText;

            saveTasks();
            renderTasks();
        }
    }
});

taskList.addEventListener("change", (e) => {

    if(e.target.classList.contains("toggle")){

        const id = Number(e.target.dataset.id);

        const task = tasks.find(
            task => task.id === id
        );

        task.completed = e.target.checked;

        saveTasks();
        renderTasks();
    }
});

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();
    });

});

renderTasks();