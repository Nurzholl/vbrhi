const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCountElement = document.getElementById('taskCount');
const checkbox = document.createElement('input');
              

let tasks = []; 

function renderTasks() {
    taskList.innerHTML = ''; 
    
    
    for (let i = 0; i < tasks.length; i++) {
        const li = document.createElement('li');
        
        
        if (tasks[i].completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span onclick="toggleTask(${i})">${tasks[i].text}</span>
            <button class="delete-btn" onclick="deleteTask(${i})">✖</button>
        `;
        
        taskList.appendChild(li);
    }

   
    taskCountElement.textContent = tasks.length;
}


function addTask() {
    const text = taskInput.value.trim();
    
    if (text !== "") {
        tasks.push({ text: text, completed: false });
        taskInput.value = ""; 
        renderTasks();
    }
}



function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

  (addEventListener)
addTaskBtn.addEventListener('click', addTask);


taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});