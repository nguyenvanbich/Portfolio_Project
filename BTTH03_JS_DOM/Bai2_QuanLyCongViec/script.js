// Khởi tạo dữ liệu từ LocalStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const modal = document.getElementById('taskModal');
const taskForm = document.getElementById('taskForm');
const taskContainer = document.getElementById('taskContainer');

// 1. Hàm Render danh sách Card
function renderTasks() {
    taskContainer.innerHTML = '';
    
    if (tasks.length === 0) {
        taskContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">Danh sách trống. Hãy thêm công việc mới!</p>';
    }

    tasks.forEach((task, index) => {
        const card = document.createElement('div');
        card.className = `task-card priority-${task.priority} ${task.completed ? 'completed' : ''}`;
        
        card.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.desc}</p>
            <div style="font-size: 0.9em; color: #666;">
                📅 Hạn: ${task.deadline} <br>
                🚩 Ưu tiên: <strong>${task.priority}</strong>
            </div>
            <div class="card-actions">
                <button onclick="toggleStatus(${index})">${task.completed ? 'Hoàn tác' : 'Xong'}</button>
                <button onclick="editTask(${index})">Sửa</button>
                <button onclick="deleteTask(${index})" style="color:red">Xóa</button>
            </div>
        `;
        taskContainer.appendChild(card);
    });
    updateStats();
}

// 2. Hàm Thống kê
function updateStats() {
    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    document.getElementById('totalTasks').innerText = total;
    document.getElementById('doneTasks').innerText = done;
    document.getElementById('pendingTasks').innerText = total - done;
}

// 3. Xử lý Modal
document.getElementById('btnOpenModal').onclick = () => {
    taskForm.reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('modalTitle').innerText = 'Thêm công việc mới';
    modal.style.display = 'block';
};

document.getElementById('btnClose').onclick = () => modal.style.display = 'none';

// 4. Lưu Công việc (Thêm/Sửa)
taskForm.onsubmit = (e) => {
    e.preventDefault();
    const index = document.getElementById('editIndex').value;
    
    const taskData = {
        title: document.getElementById('taskTitle').value,
        desc: document.getElementById('taskDesc').value,
        deadline: document.getElementById('deadline').value,
        priority: document.getElementById('priority').value,
        completed: index !== "" ? tasks[index].completed : false
    };

    if (index === "") {
        tasks.push(taskData);
    } else {
        tasks[index] = taskData;
    }

    saveAndRender();
    modal.style.display = 'none';
};

// 5. Đổi trạng thái Hoàn thành
window.toggleStatus = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
};

// 6. Xóa công việc
window.deleteTask = (index) => {
    if (confirm('Bạn có chắc muốn xóa công việc này?')) {
        tasks.splice(index, 1);
        saveAndRender();
    }
};

// 7. Sửa công việc
window.editTask = (index) => {
    const t = tasks[index];
    document.getElementById('editIndex').value = index;
    document.getElementById('taskTitle').value = t.title;
    document.getElementById('taskDesc').value = t.desc;
    document.getElementById('deadline').value = t.deadline;
    document.getElementById('priority').value = t.priority;
    document.getElementById('modalTitle').innerText = 'Chỉnh sửa công việc';
    modal.style.display = 'block';
};

// Hàm bổ trợ: Lưu vào LocalStorage và vẽ lại giao diện
function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Chạy lần đầu khi load trang
renderTasks();