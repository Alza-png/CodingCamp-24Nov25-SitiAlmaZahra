//Penyimpanan Sementara For Todos Item
let todos = [];

function validateFrom() { 

    const todo = document.getElementById('todo-input').value;
    const date = document.getElementById('todo-date').value;

    //Wajib mengisi keduanya
    if (todo=== '' || date === '') {
        alert('Please fill in both the todo item and date.');
    } else {   
            addTodo(todo, date);
    
        document.getElementById('todo-input').Value = ' ';
        document.getElementById('todo-date').Value = ' ';
    }  
}

function addTodo(todo, date) {
    const todoItem = {
        task: todo,
        date: date,
    }
    todos.push(todoItem);
    renderTodos();
   
}


//reder to do item
function renderTodos() {
    const todoList = document.getElementById('todo-list');

    //clear existing items
    todoList.innerHTML = '';

    //render each todo item
    todos.forEach((item, index) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} <span class="text-sm text-gray-500">(${todo.Date})</span></p>
            <hr /r>
        </li>`;
    }); 
}

//clear all to do item
function clearTodos() {
    todos = [];
    renderTodos();
}

//function to filter todo items by date
function filter() { }