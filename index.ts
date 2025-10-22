// ----------------Global variables --------------------------
const taskContainer = document.getElementById("taskContainer")as HTMLDivElement;
const doneContainer = document.getElementById("doneContainer")as HTMLDivElement;


// ----------------Function --------------------------
function createTaskElement(val:any){
  
  const task = document.createElement("div");
  task.id="task"
  const btnRemove=btnDone()
  const cheackBoxBtn=cheackBox(task)
  task.append(cheackBoxBtn,val,btnRemove);
  return task
}
function btnDone(){
  const btnRemove=document.createElement('button')
  btnRemove.id='btnremove'
  btnRemove.className='btn'
  btnRemove.textContent='remove'
  btnRemove.addEventListener('click',()=>{
    btnRemove.parentElement?.remove()
  })
  return btnRemove
}
function cheackBox(task:any){
  const cheackBox = document.createElement("input");
  cheackBox.type = "checkbox";
  cheackBox.addEventListener("click", () => {
    if(cheackBox.checked){
      doneContainer.appendChild(task)
    }
    else{
      taskContainer.append(task)
    }
  });
  return cheackBox;
}

function createTask() {
  const input = document.querySelector<HTMLInputElement>("input");
  const btn = document.getElementById("btnSubmit")as HTMLButtonElement;
  btn.addEventListener("click", (e) => {
    if (input?.value) {
      e.preventDefault();
      const task=createTaskElement(input.value)
     taskContainer.appendChild(task);
      input.value="" 
    }
    else{
      alert('enter your task')
    }
  });
}
createTask();