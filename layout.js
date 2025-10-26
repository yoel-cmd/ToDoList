// ----------------get Elements--------------------
var root = document.getElementById('root');
// ----------------create Elements--------------------
var main = document.createElement('main');
main.className = 'main';
var header = document.createElement('header');
header.className = 'header';
var footer = document.createElement('footer');
footer.className = 'footere';
var btnDeletAll = document.createElement('button');
btnDeletAll.id = 'btnDeletAll';
btnDeletAll.className = 'btn-footere';
btnDeletAll.textContent = 'Delete All';
var btnAllDone = document.createElement('button');
btnAllDone.id = 'btnDeleteDone';
btnAllDone.className = 'btn-footere';
btnAllDone.textContent = 'Delete  Done';
var title = document.createElement('h2');
var titleTask = document.createElement('h2');
titleTask.className = 'title';
var titleDone = document.createElement('h2');
titleDone.className = 'title';
var containerA = document.createElement('div');
var containerB = document.createElement('div');
// ----------------containers--------------------
var taskContainer = document.createElement("div");
taskContainer.id = 'task';
taskContainer.className = 'conttainer';
var doneContainer = document.createElement("div");
doneContainer.id = 'done';
doneContainer.className = 'conttainer';
// ----------------form--------------------------
var form = document.createElement('form');
var input = document.createElement('input');
input.id = 'input';
input.placeholder = 'enter yout task';
var btnSubmit = document.createElement('button');
btnSubmit.className = 'btn';
btnSubmit.id = 'btnSubmit';
btnSubmit.type = 'submit';
btnSubmit.textContent = 'Add Task';
// ----------------text content--------------------------
title.textContent = "Todo List ";
titleTask.textContent = "Today's Tasks";
titleDone.textContent = 'Done :';
// ----------------append--------------------------
header.appendChild(title);
containerA.append(titleTask, taskContainer);
containerB.append(titleDone, doneContainer);
footer.append(btnAllDone, btnDeletAll);
main.append(containerA, containerB);
form.append(input, btnSubmit);
if (root) {
    root.append(header, form, main, footer);
}
