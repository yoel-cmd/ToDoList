// ----------------Global variables --------------------------
var taskContainer = document.getElementById("taskContainer");
var doneContainer = document.getElementById("doneContainer");
// ----------------Function --------------------------
function createTaskElement(val, listName, id) {
    var task = document.createElement("div");
    task.className = "task-it";
    var btnRemove = createBtnRemove(id, listName);
    var cheackBoxBtn = cheackBox(task, val, id);
    task.append(cheackBoxBtn, val, btnRemove);
    return task;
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
function removeFromLocalStorage(id, listName) {
    var container = JSON.parse(localStorage.getItem(listName) || "[]");
    var newArr = container.filter(function (task) { return task.id !== id; });
    localStorage.setItem(listName, JSON.stringify(newArr));
}
function cheackBox(task, val, id) {
    var cheackBox = document.createElement("input");
    cheackBox.type = "checkbox";
    cheackBox.addEventListener("click", function () {
        var _a;
        if (((_a = task.parentElement) === null || _a === void 0 ? void 0 : _a.id) === 'taskContainer') {
            doneContainer.appendChild(task);
            removeFromLocalStorage(id, 'task');
            writeTolocalStorage(val, "done");
        }
        else {
            taskContainer.append(task);
            removeFromLocalStorage(id, 'done');
            writeTolocalStorage(val, "task");
        }
    });
    return cheackBox;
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
loadTaskAndDone();
