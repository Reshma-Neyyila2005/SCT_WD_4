const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");

// Add button click
document.getElementById("addBtn").addEventListener("click", function () {
    const task = taskInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (task === "" || date === "" || time === "") {
        alert("Please enter task, date and time!");
        return;
    }

    const li = document.createElement("li");

    const textDiv = document.createElement("div");
    textDiv.classList.add("task-text");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task;
    titleSpan.classList.add("task-title");

    const dateTimeSpan = document.createElement("span");
    dateTimeSpan.textContent = date + " " + time;
    dateTimeSpan.classList.add("task-datetime");

    textDiv.appendChild(titleSpan);
    textDiv.appendChild(dateTimeSpan);

    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("task-buttons");

    // Completed button
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Completed";
    doneBtn.classList.add("completed");
    doneBtn.onclick = function () {
        li.classList.toggle("completed");
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.onclick = function () {
        taskInput.value = titleSpan.textContent;
        dateInput.value = date;
        timeInput.value = time;
        li.remove();
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");
    deleteBtn.onclick = function () {
        li.remove();
    };

    buttonDiv.appendChild(doneBtn);
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(textDiv);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);

    // Clear inputs
    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
});

