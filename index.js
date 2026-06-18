
const addTaskBtn  = document.getElementById('addTaskBtn');
const taskInput   = document.getElementById('taskInput');
const taskList    = document.getElementById('taskList');
const emptyMsg    = document.getElementById('emptyMsg');


function updateEmptyMessage() {
  emptyMsg.style.display = taskList.children.length === 0 ? 'block' : 'none';
}


function addTask() {
  const text = taskInput.value.trim();

  
  if (text === '') {
    taskInput.focus();
    return;
  }

 
  const li = document.createElement('li');
  li.className = 'list-group-item';

  
  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  span.addEventListener('click', function () {
    span.classList.toggle('completed');
  });

  
  const editBtn = document.createElement('button');
  editBtn.textContent = '✏️ Edit';
  editBtn.className = 'btn btn-outline-warning btn-action';

  editBtn.addEventListener('click', function () {
    const newText = prompt('Edit task:', span.textContent);
    if (newText !== null && newText.trim() !== '') {
      span.textContent = newText.trim();
     
      span.classList.remove('completed');
    }
  });

  
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️ Delete';
  deleteBtn.className = 'btn btn-outline-danger btn-action';

 
  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateEmptyMessage();
  });

  
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  
  taskList.appendChild(li);

  
  taskInput.value = '';
  taskInput.focus();

  updateEmptyMessage();
}


addTaskBtn.addEventListener('click', addTask);


taskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addTask();
});

updateEmptyMessage();
