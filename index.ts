// ----------------Global variables --------------------------
const taskContainer = document.getElementById("task") as HTMLDivElement;
const doneContainer = document.getElementById("done") as HTMLDivElement;

// ----------------Function --------------------------

function createTaskElement(val: any, listName: string, id: any) {
  const task = document.createElement("div");
  task.draggable = true;
  task.className = "task-item";
  task.dataset.id = id;
  task.dataset.list = listName;
  const text = document.createElement("p");
  text.textContent = val;
  const btnRemove = createBtnRemove(id, listName);
  const cheackBoxBtn = cheackBox(task, val, id);
  const BtnEditText = EditText(task, text, val, id);

  task.append(cheackBoxBtn, text, BtnEditText, btnRemove);

  return task;
}
function EditText(task: any, text: HTMLElement, val: string, id: any) {
  const btnEdit = document.createElement("button");
  btnEdit.className = "btnContainer";
  btnEdit.id = "btnEdit";
  btnEdit.textContent = "Edit";

  btnEdit.addEventListener("click", () => {
    text.contentEditable = "true";
    text.focus();
  });
  text.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      text.contentEditable = "false";
      removeFromLocalStorage(id, task.parentElement?.id);
      writeTolocalStorage(text.textContent, task.parentElement?.id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      text.textContent = val;
      text.contentEditable = "false";
    }
  });
  return btnEdit;
}
function createBtnRemove(id: any, listName: string) {
  const btnRemove = document.createElement("button");
  btnRemove.id = "btnremove";
  btnRemove.className = "btnContainer";
  btnRemove.textContent = "remove";
  btnRemove.addEventListener("click", () => {
    btnRemove.parentElement?.remove();
    removeFromLocalStorage(id, listName);
  });
  return btnRemove;
}
function cheackBox(task: any, val: string, id: any) {
  const cheackBox = document.createElement("input");
  cheackBox.type = "checkbox";
  cheackBox.addEventListener("click", () => {
    if (task.parentElement?.id === "task") {
      doneContainer.appendChild(task);
      removeFromLocalStorage(id, "task");
      writeTolocalStorage(val, "done");
    } else {
      taskContainer.append(task);
      removeFromLocalStorage(id, "done");
      writeTolocalStorage(val, "task");
    }
  });
  return cheackBox;
}
function createTask() {
  const input = document.querySelector<HTMLInputElement>("input");
  const btn = document.getElementById("btnSubmit") as HTMLButtonElement;
  btn.addEventListener("click", (e) => {
    if (input?.value) {
      e.preventDefault();

      writeTolocalStorage(input.value, "task");

      loadTaskAndDone();

      input.value = "";
    }
  });
}
// ----------------LocalStorage --------------------------
function DeleteAllTask() {
  const btnDeletAllTask = document.getElementById(
    "btnDeletAll"
  ) as HTMLButtonElement;
  btnDeletAllTask?.addEventListener("click", () => {
    let taskList = JSON.parse(localStorage.getItem("task") || "[]");
    let doneList = JSON.parse(localStorage.getItem("done") || "[]");
    taskList = [];
    doneList = [];
    localStorage.setItem("task", JSON.stringify(taskList));
    localStorage.setItem("done", JSON.stringify(doneList));
    loadTaskAndDone();
  });
}
function DeleteDone() {
  const btnDeletDone = document.getElementById(
    "btnDeleteDone"
  ) as HTMLButtonElement;
  btnDeletDone.addEventListener("click", () => {
    let doneList = JSON.parse(localStorage.getItem("done") || "[]");
    doneList = [];
    localStorage.setItem("done", JSON.stringify(doneList));
    loadTaskAndDone();
  });
}
function removeFromLocalStorage(id: any, listName: string) {
  const container = JSON.parse(localStorage.getItem(listName) || "[]");
  const newArr = container.filter((task: any) => task.id !== id);

  localStorage.setItem(listName, JSON.stringify(newArr));
}
function writeTolocalStorage(text: string, list: string) {
  const obj = {
    text: text,
    id: 0,
  };
  const local = JSON.parse(localStorage.getItem(list) || "[]");
  local.length ? (obj.id = local[local.length - 1].id + 1) : (obj.id = 1);
  local.push(obj);
  localStorage.setItem(list, JSON.stringify(local));
  loadTaskAndDone();
}
function handleTaskTransfer(task: HTMLElement | null, text: string) {
  if (!task) return;
  const originalId = task.dataset.id;
  const originalListName = task.dataset.list;
  const destinationContainer = task.parentElement;
  let destinationListName = "";
  if (!destinationContainer) return;
  if (destinationContainer.id === "task") {
    destinationListName = "task";
  } else if (destinationContainer.id === "done") {
    destinationListName = "done";
  } else {
    return;
  }
  if (originalId && originalListName) {
    const parsedOriginalId = parseInt(originalId);
    removeFromLocalStorage(parsedOriginalId, originalListName);
    writeTolocalStorage(text, destinationListName);
    task.dataset.list = destinationListName;
  }
}
function attachingEvent(taskOrDone: Element | null, text: string) {
  if (!taskOrDone) return;

  taskOrDone?.addEventListener("dragstart", () => {
    taskOrDone.classList.add("dragging");
  });
  taskOrDone?.addEventListener("dragend", (e: Event) => {
    const draggableEvent = e.target as any;
    handleTaskTransfer(draggableEvent, text);
    taskOrDone.classList.remove("dragging");
  });
}
function sortObjectsInContainer(container: Element | null) {
  if (!container) return;
  container.addEventListener("dragover", (e: any) => {
    e.preventDefault();
    const afterElement = getDrageAfterEllement(container, e.clientY);
    const draggable = document.querySelector(".dragging");

    if (!draggable) return;
    if (afterElement == null) {
      container.appendChild(draggable);
    } else {
      container.insertBefore(draggable, afterElement);
    }
  });
}
function loadTaskAndDone() {
  taskContainer.innerHTML = "";
  doneContainer.innerHTML = "";
  const taskList = JSON.parse(localStorage.getItem("task") || "[]");
  const doneList = JSON.parse(localStorage.getItem("done") || "[]");
  sortObjectsInContainer(doneContainer);
  sortObjectsInContainer(taskContainer);

  if (taskList.length) {
    for (let index = 0; index < taskList.length; index++) {
      const task: Element = createTaskElement(
        taskList[index].text,
        "task",
        taskList[index].id
      );
      attachingEvent(task, taskList[index].text);
      taskContainer.append(task);
    }
  }
  if (doneList.length) {
    for (let index = 0; index < doneList.length; index++) {
      const done: any = createTaskElement(
        doneList[index].text,
        "done",
        doneList[index].id
      );
      attachingEvent(done, doneList[index].text);
      doneContainer.append(done);
    }
  }
}
function getDrageAfterEllement(container: Element | null, y: number) {
  if (!container) return null;
  const draggableElement = [
    ...container.querySelectorAll(".task-item:not(.dragging)"),
  ];

  return draggableElement.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    },
    { offset: Number.NEGATIVE_INFINITY }
  ).element;
}

createTask();
DeleteAllTask();
DeleteDone();
loadTaskAndDone();
