// ----------------Global variables --------------------------
const taskContainer = document.getElementById(
  "task"
) as HTMLDivElement;
const doneContainer = document.getElementById(
  "done"
) as HTMLDivElement;

// ----------------Function --------------------------

function createTaskElement(val: any, listName: string, id: any) {
  const task = document.createElement("div");
  task.className = "task-item";
  const text=document.createElement('p');
  text.textContent=val
  const btnRemove = createBtnRemove(id, listName);
  const cheackBoxBtn = cheackBox(task, val, id);
  const BtnEditText = EditText(task,text,val,id);

  task.append(cheackBoxBtn,text, BtnEditText, btnRemove);
  return task;
}
function EditText(task:any,text:HTMLElement,val:string,id:any) {
  const btnEdit=document.createElement('button')
  btnEdit.className="btnContainer"
  btnEdit.id="btnEdit"
  btnEdit.textContent='Edit'
 
  btnEdit.addEventListener("click", () => {
      text.contentEditable = "true"
    text.focus();
  });
  text.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      text.contentEditable = "false"
      removeFromLocalStorage(id,task.parentElement?.id)
      writeTolocalStorage(text.textContent,task.parentElement?.id)
    }else if(e.key==='Escape'){
      e.preventDefault();
      text.textContent=val;
      text.contentEditable = "false"
    }
  });
  return btnEdit;
}
function createBtnRemove(id: any, listName: string) {
  console.log("Id:", id);
  console.log("ListName:", listName);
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
function removeFromLocalStorage(id: any, listName: string) {
  const container = JSON.parse(localStorage.getItem(listName) || "[]");
  const newArr = container.filter((task: any) => task.id !== id);

  localStorage.setItem(listName, JSON.stringify(newArr));
}
function DeleteAllTask(){
  const btnDeletAllTask = document.getElementById("btnDeletAll") as HTMLButtonElement;
  btnDeletAllTask?.addEventListener('click',()=>{
  let taskList = JSON.parse(localStorage.getItem("task") || "[]");
  let doneList = JSON.parse(localStorage.getItem("done") || "[]");
  taskList=[];
  doneList=[];
  localStorage.setItem('task',JSON.stringify(taskList))
  localStorage.setItem('done',JSON.stringify(doneList))
  loadTaskAndDone()
  })

}
function DeleteDone(){
  const btnDeletDone = document.getElementById("btnDeleteDone") as HTMLButtonElement;
  btnDeletDone.addEventListener('click',()=>{
    let doneList = JSON.parse(localStorage.getItem("done") || "[]");
    doneList=[]
    localStorage.setItem('done',JSON.stringify(doneList))
    loadTaskAndDone()
  })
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
function loadTaskAndDone() {
  taskContainer.innerHTML = "";
  doneContainer.innerHTML = "";
  const taskList = JSON.parse(localStorage.getItem("task") || "[]");
  const doneList = JSON.parse(localStorage.getItem("done") || "[]");
  if (taskList.length) {
    for (let index = 0; index < taskList.length; index++) {
      const task: any = createTaskElement(
        taskList[index].text,
        "task",
        taskList[index].id
      );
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

      doneContainer.append(done);
    }
  }
}


createTask();
DeleteAllTask()
DeleteDone()
loadTaskAndDone();
