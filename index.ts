function createTask() {
  const input = document.querySelector<HTMLInputElement>("input");
  const btn = document.getElementById("btnSubmit")as HTMLButtonElement;
  const taskContainer = document.getElementById("taskContainer")as HTMLDivElement;
  const doneContainer = document.getElementById("doneContainer")as HTMLDivElement;
  btn.addEventListener("click", (e) => {
    if (input?.value) {
      e.preventDefault();
      const task = document.createElement("div");
      task.id="task"
      const btnRemove=document.createElement('button')
      btnRemove.id='btnremove'
      btnRemove.className='btn'
      btnRemove.textContent='◉_◉'
      const cheackBox = document.createElement("input");
      cheackBox.type = "checkbox";
      task.append(cheackBox, input.value,btnRemove);
      taskContainer.appendChild(task);
      input.value=""
      btnRemove.addEventListener('click',()=>{
        btnRemove.parentElement?.remove()
      })
      cheackBox.addEventListener("click", () => {
        if(cheackBox.checked){
        doneContainer.appendChild(task)
        }
        else{
          taskContainer.append(task)
        }
        
      });
    }
    else{
      alert('enter your task')
    }
  });
}
createTask();
