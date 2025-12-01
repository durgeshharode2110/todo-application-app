
let todoItemContainer=document.getElementById("todoItemContainer");
let addTodoButton = document.getElementById('addTodoButton');
let saveButtonEl = document.getElementById('saveButton');
function getTodoListFromLocalStorage(){
    let stringyfiedTodoList=localStorage.getItem('todoList');
    let parsedTodoList = JSON.parse(stringyfiedTodoList);
    if (parsedTodoList===null){
        return []
    }
    else{
        return parsedTodoList;
    }
}
let todoList=getTodoListFromLocalStorage()
let todosCount = todoList.length;

saveButtonEl.onclick=function(){
    localStorage.setItem('todoList',JSON.stringify(todoList));
}

function onTodoStatusChange(checkboxId,labelId,todoId){
    let checkboxEl= document.getElementById(checkboxId);
    let labelEl = document.getElementById(labelId);
    labelEl.classList.toggle("checked");
    let statusIndex = todoList.findIndex(function(eachTodo){
         if (todoId==='todo'+eachTodo.uniqueid){
            return true
         }
         else {
            return false
         }
    })
    let todoObject = todoList[statusIndex];
    if (todoObject.isChecked===false){
        todoObject.isChecked=true
    }
    else{
       todoObject.isChecked = false;
    }
    console.log(statusIndex)
    console.log(todoObject)

    }
    
function onDeleteTodo(todoId){
   let todoElement=document.getElementById(todoId);
   todoItemContainer.removeChild(todoElement);
   let deletedTodoElementIndex = todoList.findIndex(function(todo){
    let eachTodoId = "todo"+todo.uniqueid 
    if (eachTodoId===todoId){
         return true
    }
   })
   todoList.splice(deletedTodoElementIndex,1);

}

function createAndAppendTodo(todo){
  let todoId="todo"+todo.uniqueid  ;
  let checkboxId ='checkbox' + todo.uniqueid;
  let labelId='label'+todo.uniqueid;

let todoElement=document.createElement('li');
todoElement.id=todoId;
todoElement.classList.add('todo-item-container','d-flex','flex-row');
todoItemContainer.appendChild(todoElement);

let checkboxElement=document.createElement('input');
checkboxElement.type='checkbox';
checkboxElement.id=checkboxId;
checkboxElement.checked=todo.isChecked;
checkboxElement.classList.add('checkbox-input');
todoElement.appendChild(checkboxElement);

checkboxElement.onclick=()=>{
       onTodoStatusChange(checkboxId,labelId,todoId)
}

let labelContainer=document.createElement('label');
labelContainer.classList.add("label-container",'d-flex','flex-row');
todoElement.appendChild(labelContainer);


let labelElement=document.createElement('label');
labelElement.id=labelId;
labelElement.htmlFor=checkboxId;
labelElement.classList.add("checkbox-label");
labelElement.textContent=todo.text;
if (todo.isChecked===true){
    labelElement.classList.add('checked')
}
else{
    labelElement.classList.remove('checked');
}
labelContainer.appendChild(labelElement);

let deleteIconContainer=document.createElement('div');
deleteIconContainer.classList.add('delete-icon-container');
labelContainer.appendChild(deleteIconContainer);

let deleteIcon=document.createElement('i');
deleteIcon.classList.add('delete-icon','far','fa-trash-alt');
deleteIcon.onclick=function(){
    onDeleteTodo(todoId);
}

deleteIconContainer.appendChild(deleteIcon);


}


for (let todo of todoList){
    createAndAppendTodo(todo)
}


function onAddTodo(){
    let userInputEl = document.getElementById('todoUserInput');
    let userInputValue = userInputEl.value;
    if (userInputValue===""){
        alert("Enter valid text");
        return true
    }
    
    todosCount=todosCount+1;
    let newTodo = {
        text:userInputValue,
        uniqueid:todosCount,
        isChecked:false
    }
    createAndAppendTodo(newTodo);
    todoList.push(newTodo)
    userInputEl.value="";

}

addTodoButton.addEventListener('click',(Event)=>{
    
     onAddTodo()
});

