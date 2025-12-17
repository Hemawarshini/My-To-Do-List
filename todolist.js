const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
      const taskItem = document.createElement('li');
        taskItem.textContent = taskText;
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.classList.add('remove-btn');
        removeButton.addEventListener('click', () => {
            taskItem.remove();
        });
        taskItem.appendChild(removeButton);
        taskItem.addEventListener('click', () => {
            taskItem.classList.toggle('completed');
        });
        taskList.appendChild(taskItem);
         taskInput.value = '';
    }
});
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTaskButton.click();
    }
});





    
        

        
        

        
        

        
        

        

        
        
      
       



