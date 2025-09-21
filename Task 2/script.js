        // ==================== FORM VALIDATION - Objective 2 ====================
        
        const contactForm = document.getElementById('contactForm');
        
        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Phone validation regex (basic)
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;

        function showError(fieldId, message) {
            const errorDiv = document.getElementById(fieldId + 'Error');
            const field = document.getElementById(fieldId);
            
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            field.style.borderColor = '#e74c3c';
        }

        function hideError(fieldId) {
            const errorDiv = document.getElementById(fieldId + 'Error');
            const field = document.getElementById(fieldId);
            
            errorDiv.style.display = 'none';
            field.style.borderColor = '#e1e5e9';
        }

        function validateForm() {
            let isValid = true;
            
            // Name validation
            const name = document.getElementById('name').value.trim();
            if (name.length < 2) {
                showError('name', 'Name must be at least 2 characters long');
                isValid = false;
            } else {
                hideError('name');
            }
            
            // Email validation
            const email = document.getElementById('email').value.trim();
            if (!emailRegex.test(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            } else {
                hideError('email');
            }
            
            // Phone validation (optional field)
            const phone = document.getElementById('phone').value.trim();
            if (phone && !phoneRegex.test(phone)) {
                showError('phone', 'Please enter a valid phone number');
                isValid = false;
            } else {
                hideError('phone');
            }
            
            // Subject validation
            const subject = document.getElementById('subject').value;
            if (!subject) {
                showError('subject', 'Please select a subject');
                isValid = false;
            } else {
                hideError('subject');
            }
            
            // Message validation
            const message = document.getElementById('message').value.trim();
            if (message.length < 10) {
                showError('message', 'Message must be at least 10 characters long');
                isValid = false;
            } else {
                hideError('message');
            }
            
            return isValid;
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Show success message
                document.getElementById('successMessage').style.display = 'block';
                
                // Reset form after 2 seconds
                setTimeout(() => {
                    contactForm.reset();
                    document.getElementById('successMessage').style.display = 'none';
                }, 2000);
            }
        });

        // ==================== TO-DO LIST - Objective 4 ====================
        
        let todos = [];
        let todoIdCounter = 1;

        const todoInput = document.getElementById('todoInput');
        const addBtn = document.getElementById('addTodoBtn');
        const todoList = document.getElementById('todoList');
        const taskCount = document.getElementById('taskCount');

        function updateTaskCount() {
            taskCount.textContent = todos.length;
        }

        function renderTodos() {
            todoList.innerHTML = '';
            
            todos.forEach(todo => {
                const li = document.createElement('li');
                li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                li.innerHTML = `
                    <span>${todo.text}</span>
                    <div class="todo-actions">
                        <button class="complete-btn" onclick="toggleComplete(${todo.id})">
                            ${todo.completed ? '↶' : '✓'}
                        </button>
                        <button class="delete-btn" onclick="deleteTodo(${todo.id})">🗑️</button>
                    </div>
                `;
                todoList.appendChild(li);
            });
            
            updateTaskCount();
        }

        function addTodo() {
            const text = todoInput.value.trim();
            
            if (text === '') {
                alert('Please enter a task!');
                return;
            }
            
            if (text.length > 100) {
                alert('Task is too long! Please keep it under 100 characters.');
                return;
            }
            
            const newTodo = {
                id: todoIdCounter++,
                text: text,
                completed: false,
                createdAt: new Date().toLocaleString()
            };
            
            todos.unshift(newTodo); // Add to beginning of array
            todoInput.value = '';
            renderTodos();
        }

        function toggleComplete(id) {
            todos = todos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            );
            renderTodos();
        }

        function deleteTodo(id) {
            if (confirm('Are you sure you want to delete this task?')) {
                todos = todos.filter(todo => todo.id !== id);
                renderTodos();
            }
        }

        // Event listeners for to-do list
        addBtn.addEventListener('click', addTodo);
        
        todoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });

        // ==================== MOBILE NAVIGATION ====================
        
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // ==================== SMOOTH SCROLLING ====================
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const target = this.getAttribute('href');
                if (target.startsWith('#')) {
                    const element = document.querySelector(target);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });

        // Initialize with sample todos
        todos = [
            { id: todoIdCounter++, text: "Learn HTML, CSS, and JavaScript", completed: true },
            { id: todoIdCounter++, text: "Build responsive layouts", completed: false },
            { id: todoIdCounter++, text: "Master DOM manipulation", completed: false }
        ];
        
        renderTodos();