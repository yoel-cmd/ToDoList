// ----------------Global variables --------------------------
var taskContainer = document.getElementById("taskContainer");
var doneContainer = document.getElementById("doneContainer");
// ----------------Function --------------------------
function createTaskElement(val) {
    var task = document.createElement("div");
    task.id = "task";
    var btnRemove = btnDone();
    var cheackBoxBtn = cheackBox(task);
    task.append(cheackBoxBtn, val, btnRemove);
    return task;
}
function btnDone() {
    var btnRemove = document.createElement('button');
    btnRemove.id = 'btnremove';
    btnRemove.className = 'btn';
    btnRemove.textContent = 'remove';
    btnRemove.addEventListener('click', function () {
        var _a;
        (_a = btnRemove.parentElement) === null || _a === void 0 ? void 0 : _a.remove();
    });
    return btnRemove;
}
function cheackBox(task) {
    var cheackBox = document.createElement("input");
    cheackBox.type = "checkbox";
    cheackBox.addEventListener("click", function () {
        if (cheackBox.checked) {
            doneContainer.appendChild(task);
        }
        else {
            taskContainer.append(task);
        }
    });
    return cheackBox;
}
function createTask() {
    var input = document.querySelector("input");
    var btn = document.getElementById("btnSubmit");
    btn.addEventListener("click", function (e) {
        if (input === null || input === void 0 ? void 0 : input.value) {
            e.preventDefault();
            var task = createTaskElement(input.value);
            taskContainer.appendChild(task);
            input.value = "";
        }
        else {
            alert('enter your task');
        }
    });
}
createTask();
