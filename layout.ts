// ----------------get Elements--------------------
const root=document.getElementById('root')


// ----------------create Elements--------------------
const main=document.createElement('main')
main.className='main';

const header=document.createElement('header')
header.className='header';

const footer=document.createElement('footer')
footer.className='footere'

const btnDeletAll=document.createElement('button')
btnDeletAll.id='btnDeletAll'
btnDeletAll.className='btn-footere'
btnDeletAll.textContent='Delete All'

const btnAllDone=document.createElement('button')
btnAllDone.id='btnDeleteDone'
btnAllDone.className='btn-footere'
btnAllDone.textContent='Delete  Done'

const title=document.createElement('h2')
const titleTask=document.createElement('h2')
titleTask.className='title'

const titleDone=document.createElement('h2')
titleDone.className='title'

const containerA=document.createElement('div')
const containerB=document.createElement('div')


// ----------------containers--------------------
const taskContainer=document.createElement("div")
taskContainer.id='task'
taskContainer.className='conttainer'

const doneContainer=document.createElement("div")
doneContainer.id='done'
doneContainer.className='conttainer'

// ----------------form--------------------------
const form=document.createElement('form')
const input=document.createElement('input')
input.id='input'
input.placeholder='enter yout task'

const btnSubmit=document.createElement('button')
btnSubmit.className='btn'
btnSubmit.id='btnSubmit'
btnSubmit.type='submit'
btnSubmit.textContent='Add Task'


// ----------------text content--------------------------
title.textContent="Todo List "
titleTask.textContent=`Today's Tasks`
titleDone.textContent='Done :'

// ----------------append--------------------------
header.appendChild(title)
containerA.append(titleTask,taskContainer)
containerB.append(titleDone,doneContainer)
footer.append(btnAllDone,btnDeletAll)
main.append(containerA,containerB)
form.append(input,btnSubmit)
if (root) {
	root.append(header,form, main,footer);
}





