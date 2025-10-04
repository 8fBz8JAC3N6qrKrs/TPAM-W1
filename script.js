let taskIndex = 0;
let taskCount = 0;
let completedTaskCount = 0;

document.getElementById("submit-task-button").onclick = () => {
    const task = document.getElementById("taskname");

    const taskDiv = document.createElement("div");
    taskDiv.id = `task_${taskIndex++}`;
    taskDiv.textContent = task.value;

    const todoButton = document.createElement("button");
    todoButton.textContent = "Do zrobienia";
    todoButton.type = "button";
    todoButton.id = "move-task-todo-button";
    todoButton.addEventListener("click", () => moveTask("todo-todos", taskDiv));
    todoButton.addEventListener("click", updateCounts);

    const currentButton = document.createElement("button");
    currentButton.textContent = "W trakcie";
    currentButton.type = "button";
    currentButton.id = "move-task-current-button";
    currentButton.addEventListener("click", () => moveTask("current-todos", taskDiv));
    currentButton.addEventListener("click", updateCounts);

    const doneButton = document.createElement("button");
    doneButton.textContent = "Zrobione";
    doneButton.type = "button";
    doneButton.id = "move-task-done-button";
    doneButton.addEventListener("click", () => moveTask("done-todos", taskDiv));
    doneButton.addEventListener("click", updateCounts);

    const removeButton = document.createElement("button");
    removeButton.textContent = "Usuń";
    removeButton.type = "button";
    removeButton.id = "remove-task-button";
    removeButton.addEventListener("click", () => taskDiv.remove());
    removeButton.addEventListener("click", updateCounts);

    taskDiv.appendChild(todoButton);
    taskDiv.appendChild(currentButton);
    taskDiv.appendChild(doneButton);
    taskDiv.appendChild(removeButton);
    moveTask("todo-todos", taskDiv);
    updateCounts();
    task.value = '';
}

const moveTask = (moveTo, value) => {
    document.getElementById(moveTo).appendChild(value);
}

const updateCounts = () => {
    todoCount = document.getElementById("todo-todos").childElementCount;
    currentCount = document.getElementById("current-todos").childElementCount;
    doneCount = document.getElementById("done-todos").childElementCount;
    taskCount = todoCount+currentCount+doneCount;
    completedTaskCount = doneCount;
    document.getElementById("task-count").innerHTML = `<p>Liczba zadań: ${taskCount} </p>`
    document.getElementById("completed-task-count").innerHTML = `<p>Liczba zrobionych zadań: ${completedTaskCount} </p>`
}
updateCounts();