let tasks = [];

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: input.value.trim(),
        completed: false
    });

    input.value = "";
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.name}
            </span>
            <button onclick="completeTask(${index})">
                ${task.completed ? 'Undo' : 'Done'}
            </button>
        `;

        list.appendChild(li);
    });

    updateProgress();
}

function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

function updateProgress() {
    let completed = tasks.filter(t => t.completed).length;

    let percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("percentage").innerText =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}