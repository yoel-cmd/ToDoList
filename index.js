// ----------------Global variables --------------------------
var taskContainer = document.getElementById("task");
var doneContainer = document.getElementById("done");
// ----------------Function --------------------------
function createTaskElement(val, listName, id) {
    var task = document.createElement("div");
    task.className = "task-item";
    var btnRemove = createBtnRemove(id, listName);
    var cheackBoxBtn = cheackBox(task, val, id);
    var text = creatText(task, val, id);
    task.append(cheackBoxBtn, text, btnRemove);
    return task;
}
function creatText(task, val, id) {
    var text = document.createElement("p");
    text.textContent = val;
    text.addEventListener("dblclick", function () {
        text.contentEditable = "true";
        text.focus();
    });
    text.addEventListener("keydown", function (e) {
        var _a, _b;
        if (e.key === "Enter") {
            e.preventDefault();
            text.contentEditable = "false";
            removeFromLocalStorage(id, (_a = task.parentElement) === null || _a === void 0 ? void 0 : _a.id);
            writeTolocalStorage(text.textContent, (_b = task.parentElement) === null || _b === void 0 ? void 0 : _b.id);
        }
        else if (e.key === 'Escape') {
            e.preventDefault();
            text.textContent = val;
            text.contentEditable = "false";
        }
    });
    return text;
}
function createBtnRemove(id, listName) {
    console.log("Id:", id);
    console.log("ListName:", listName);
    var btnRemove = document.createElement("button");
    btnRemove.id = "btnremove";
    btnRemove.className = "btn";
    btnRemove.textContent = "remove";
    btnRemove.addEventListener("click", function () {
        var _a;
        (_a = btnRemove.parentElement) === null || _a === void 0 ? void 0 : _a.remove();
        removeFromLocalStorage(id, listName);
    });
    return btnRemove;
}
function cheackBox(task, val, id) {
    var cheackBox = document.createElement("input");
    cheackBox.type = "checkbox";
    cheackBox.addEventListener("click", function () {
        var _a;
        if (((_a = task.parentElement) === null || _a === void 0 ? void 0 : _a.id) === "task") {
            doneContainer.appendChild(task);
            removeFromLocalStorage(id, "task");
            writeTolocalStorage(val, "done");
        }
        else {
            taskContainer.append(task);
            removeFromLocalStorage(id, "done");
            writeTolocalStorage(val, "task");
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
            writeTolocalStorage(input.value, "task");
            loadTaskAndDone();
            input.value = "";
        }
    });
}
// ----------------LocalStorage --------------------------
function removeFromLocalStorage(id, listName) {
    var container = JSON.parse(localStorage.getItem(listName) || "[]");
    var newArr = container.filter(function (task) { return task.id !== id; });
    localStorage.setItem(listName, JSON.stringify(newArr));
}
function DeleteAllTask() {
    var btnDeletAllTask = document.getElementById("btnDeletAll");
    btnDeletAllTask === null || btnDeletAllTask === void 0 ? void 0 : btnDeletAllTask.addEventListener('click', function () {
        var taskList = JSON.parse(localStorage.getItem("task") || "[]");
        var doneList = JSON.parse(localStorage.getItem("done") || "[]");
        taskList = [];
        doneList = [];
        localStorage.setItem('task', JSON.stringify(taskList));
        localStorage.setItem('done', JSON.stringify(doneList));
        loadTaskAndDone();
    });
}
function DeleteDone() {
    var btnDeletDone = document.getElementById("btnDeleteDone");
    btnDeletDone.addEventListener('click', function () {
        var doneList = JSON.parse(localStorage.getItem("done") || "[]");
        doneList = [];
        localStorage.setItem('done', JSON.stringify(doneList));
        loadTaskAndDone();
    });
}
function writeTolocalStorage(text, list) {
    var obj = {
        text: text,
        id: 0,
    };
    var local = JSON.parse(localStorage.getItem(list) || "[]");
    local.length ? (obj.id = local[local.length - 1].id + 1) : (obj.id = 1);
    local.push(obj);
    localStorage.setItem(list, JSON.stringify(local));
    loadTaskAndDone();
}
function loadTaskAndDone() {
    taskContainer.innerHTML = "";
    doneContainer.innerHTML = "";
    var taskList = JSON.parse(localStorage.getItem("task") || "[]");
    var doneList = JSON.parse(localStorage.getItem("done") || "[]");
    if (taskList.length) {
        for (var index = 0; index < taskList.length; index++) {
            var task = createTaskElement(taskList[index].text, "task", taskList[index].id);
            taskContainer.append(task);
        }
    }
    if (doneList.length) {
        for (var index = 0; index < doneList.length; index++) {
            var done = createTaskElement(doneList[index].text, "done", doneList[index].id);
            doneContainer.append(done);
        }
    }
}
createTask();
DeleteAllTask();
DeleteDone();
loadTaskAndDone();
