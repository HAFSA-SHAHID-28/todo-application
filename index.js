let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");
let message = document.getElementById("errorMessage");

function addTask() {
    let inputValue = input.value.trim();
    if (inputValue === "") {
        message.textContent = "Please Enter a task!";
        return;
    }
    message.textContent = "";

    let li = document.createElement("li");
    li.textContent = inputValue;

    // Container for buttons
    let btnDiv = document.createElement("div");
    btnDiv.className = "task-buttons";

    // Done Button
    let doneBtn = document.createElement("button");
    doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    doneBtn.className = "done-btn";
    doneBtn.onclick = function(e) {
        e.stopPropagation();
        li.classList.toggle("done");
    };

    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    editBtn.className = "edit-btn";
    editBtn.onclick = function(e) {
        e.stopPropagation();

        let existingEditBox = li.querySelector(".edit-box");
        if (existingEditBox) existingEditBox.remove();

        let editDiv = document.createElement("div");
        editDiv.className = "edit-box";

        let editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = li.firstChild.textContent;
        editInput.className = "edit-input";

        let updateBtn = document.createElement("button");
        updateBtn.textContent = "Update";
        updateBtn.className = "update-btn";

        updateBtn.onclick = function() {
            if (editInput.value.trim() === "") {
                alert("Task cannot be empty!");
                return;
            }
            li.firstChild.textContent = editInput.value;
            editDiv.remove();
        };

        editDiv.appendChild(editInput);
        editDiv.appendChild(updateBtn);
        li.appendChild(editDiv);
    };

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function(e) {
        e.stopPropagation();
        li.remove();
    };

    // Add all buttons into the div
    btnDiv.appendChild(doneBtn);
    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);

    li.appendChild(btnDiv);
    list.appendChild(li);

    input.value = "";
}

function deleteAll() {
    if (list.children.length === 0) {
        message.textContent = "No tasks to delete!";
        return;
    }

    let modal = document.createElement("div");
    modal.className = "delete-modal";

    let modalContent = document.createElement("div");
    modalContent.className = "delete-modal-content";

    let msg = document.createElement("p");
    msg.textContent = "Are you sure you want to delete all tasks?";

    let btnBox = document.createElement("div");
    btnBox.className = "modal-btn-box";

    let yesBtn = document.createElement("button");
    yesBtn.textContent = "Yes, Delete";
    yesBtn.className = "yes-btn";
    yesBtn.onclick = function() {
        list.innerHTML = "";
        modal.remove();
    };

    let noBtn = document.createElement("button");
    noBtn.textContent = "Cancel";
    noBtn.className = "no-btn";
    noBtn.onclick = function() {
        modal.remove();
    };

    btnBox.appendChild(yesBtn);
    btnBox.appendChild(noBtn);

    modalContent.appendChild(msg);
    modalContent.appendChild(btnBox);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
}

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});







