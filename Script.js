document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const successMessage = document.getElementById('form-success');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;
    if (nameInput.value.trim() === '') { nameError.style.display = 'block'; isValid = false; }
    else { nameError.style.display = 'none'; }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) { emailError.style.display = 'block'; isValid = false; }
    else { emailError.style.display = 'none'; }
    if (messageInput.value.trim() === '') { messageError.style.display = 'block'; isValid = false; }
    else { messageError.style.display = 'none'; }
    if (isValid) {
      successMessage.style.display = 'flex';
      contactForm.reset();
      setTimeout(() => { successMessage.style.display = 'none'; }, 5000);
    }
  });

  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const tasksCount = document.getElementById('tasks-count');
  const clearCompletedBtn = document.getElementById('clear-completed');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let todos = JSON.parse(localStorage.getItem('todos')) || [];
  let currentFilter = 'all';

  function initTodos() {
    renderTodos(); updateTasksCount();
  }

  todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const todoText = todoInput.value.trim();
    if (todoText !== '') {
      const todo = { id: Date.now(), text: todoText, completed: false };
      todos.push(todo);
      saveTodos(); renderTodos(); updateTasksCount();
      todoInput.value = ''; todoInput.focus();
    }
  });

  function renderTodos() {
    todoList.innerHTML = '';
    let filteredTodos = todos;
    if (currentFilter === 'active') filteredTodos = todos.filter(todo => !todo.completed);
    else if (currentFilter === 'completed') filteredTodos = todos.filter(todo => todo.completed);
    if (filteredTodos.length === 0) {
      const emptyMessage = document.createElement('li');
      emptyMessage.textContent = 'No tasks found';
      todoList.appendChild(emptyMessage);
      return;
    }
    filteredTodos.forEach(todo => {
      const li = document.createElement('li');
      li.classList.add('todo-item');
      if (todo.completed) li.classList.add('completed');
      li.innerHTML = `
        <span class="todo-text">${todo.text}</span>
        <div class="todo-actions">
          <button class="complete-btn">${todo.completed ? 'Undo' : 'Complete'}</button>
          <button class="delete-btn">Delete</button>
        </div>`;
      li.querySelector('.complete-btn').addEventListener('click', () => toggleComplete(todo.id));
      li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.id));
      todoList.appendChild(li);
    });
  }

  function toggleComplete(id) {
    todos = todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
    saveTodos(); renderTodos(); updateTasksCount();
  }

  function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos(); renderTodos(); updateTasksCount();
  }

  function updateTasksCount() {
    const activeTodos = todos.filter(todo => !todo.completed).length;
    tasksCount.textContent = `${activeTodos} task${activeTodos !== 1 ? 's' : ''} remaining`;
  }

  clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(todo => !todo.completed);
    saveTodos(); renderTodos(); updateTasksCount();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTodos();
    });
  });

  function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  initTodos();
});
