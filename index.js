function createTask() {
    var input = document.querySelector("input");
    var btn = document.getElementById("btnSubmit");
    var taskContainer = document.getElementById("taskContainer");
    var doneContainer = document.getElementById("doneContainer");
    btn.addEventListener("click", function (e) {
        if (input === null || input === void 0 ? void 0 : input.value) {
            e.preventDefault();
            var task_1 = document.createElement("div");
            task_1.id = "task";
            var btnRemove_1 = document.createElement('button');
            btnRemove_1.id = 'btnremove';
            btnRemove_1.className = 'btn';
            btnRemove_1.textContent = '◉_◉';
            var cheackBox_1 = document.createElement("input");
            cheackBox_1.type = "checkbox";
            task_1.append(cheackBox_1, input.value, btnRemove_1);
            taskContainer.appendChild(task_1);
            input.value = "";
            btnRemove_1.addEventListener('click', function () {
                var _a;
                (_a = btnRemove_1.parentElement) === null || _a === void 0 ? void 0 : _a.remove();
            });
            cheackBox_1.addEventListener("click", function () {
                if (cheackBox_1.checked) {
                    doneContainer.appendChild(task_1);
                }
                else {
                    taskContainer.append(task_1);
                }
            });
        }
        else {
            alert('enter your task');
        }
    });
}
createTask();
