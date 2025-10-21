const root=document.getElementById('root')

const main=document.createElement('main')
const header=document.createElement('header')
const h2=document.createElement('h2')
const form=document.createElement('form')

const taskContainer=document.createElement("div")
taskContainer.className='conttainer'

const doneContainer=document.createElement("div")
doneContainer.className='conttainer'

const input=document.createElement('input')
input.id='input'
input.placeholder='enter yout task'

const btnSubmit=document.createElement('button')
btnSubmit.id='btnSubmit'
btnSubmit.type='submit'
btnSubmit.textContent='Add Task'


const task=document.createElement('div')
task.id='task'

const ul=document.createElement('ul')
ul.id='ul'




h2.textContent="Todo List "
taskContainer.textContent=`Today's Tasks`
doneContainer.textContent='Done :'

root.append(header,main)
header.appendChild(h2)
main.append(form,taskContainer,doneContainer)
form.append(input,btnSubmit,ul)





