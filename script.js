let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        let taskId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;

        function renderTasks() {
            const taskList = document.getElementById('taskList');
            taskList.innerHTML = '';

            tasks.forEach((task, index) => {
                const taskItem = document.createElement('li');
                taskItem.className = `task-item p-4 rounded-lg border-l-4 flex items-center justify-between ${getPriorityColor(task.priority)}`;

                taskItem.innerHTML = `
                    <div class="flex-1">
                        <span class="${task.completed ? 'line-through text-gray-500' : ''} font-medium">${task.text}</span>
                        <small class="block text-gray-500">${getPriorityLabel(task.priority)}</small>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="toggleComplete(${index})" class="text-sm px-3 py-1 rounded ${task.completed ? 'bg-gray-500 text-white' : 'bg-green-500 text-white'} hover:opacity-80">${task.completed ? 'Undo' : 'Complete'}</button>
                        <button onclick="deleteTask(${index})" class="text-sm px-3 py-1 rounded bg-red-500 text-white hover:bg-red-700">Delete</button>
                    </div>
                `;

                taskList.appendChild(taskItem);
            });

            updateProgress();
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        function addTask() {
            const input = document.getElementById('taskInput');
            const prioritySelect = document.getElementById('prioritySelect');
            const taskText = input.value.trim();

            if (taskText) {
                tasks.push({
                    id: taskId++,
                    text: taskText,
                    priority: parseInt(prioritySelect.value),
                    completed: false
                });
                input.value = '';
                renderTasks();
            }
        }

        function toggleComplete(index) {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        }

        function deleteTask(index) {
            tasks.splice(index, 1);
            renderTasks();
        }

        function getPriorityColor(priority) {
            switch (priority) {
                case 1: return 'border-gray-400 bg-gray-50';
                case 2: return 'border-yellow-400 bg-yellow-50';
                case 3: return 'border-red-400 bg-red-50';
                default: return 'border-gray-400 bg-gray-50';
            }
        }

        function getPriorityLabel(priority) {
            switch (priority) {
                case 1: return 'Low Priority';
                case 2: return 'Medium Priority';
                case 3: return 'High Priority';
                default: return 'Unknown Priority';
            }
        }

        function updateProgress() {
            const totalTasks = tasks.length;
            const completedTasks = tasks.filter(task => task.completed).length;
            const progressBar = document.getElementById('progressBar');

            document.getElementById('totalCount').textContent = totalTasks;
            document.getElementById('completedCount').textContent = completedTasks;

            if (totalTasks > 0) {
                progressBar.style.width = (completedTasks / totalTasks * 100) + '%';
            } else {
                progressBar.style.width = '0%';
            }
        }

        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                addTask();
            }
        }

        // Initial render
        renderTasks();