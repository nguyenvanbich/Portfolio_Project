let students = JSON.parse(localStorage.getItem('students')) || [];
const modal = document.getElementById('studentModal');
const studentForm = document.getElementById('studentForm');

// Hàm hiển thị danh sách
function renderStudents() {
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';
    
    students.forEach((s, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.dob}</td>
                <td>${s.class}</td>
                <td>${s.email}</td>
                <td>${s.gpa}</td>
                <td>
                    <button onclick="editStudent(${index})">Sửa</button>
                    <button onclick="deleteStudent(${index})">Xóa</button>
                </td>
            </tr>
        `;
    });
    updateStats();
}

// Hàm tính thống kê
function updateStats() {
    document.getElementById('totalCount').innerText = students.length;
    const avg = students.length ? (students.reduce((sum, s) => sum + Number(s.gpa), 0) / students.length).toFixed(2) : 0;
    document.getElementById('averageScore').innerText = avg;
}

// Mở modal thêm mới
document.getElementById('btnAddNew').onclick = () => {
    studentForm.reset();
    document.getElementById('editIndex').value = '';
    document.getElementById('formTitle').innerText = 'Thêm sinh viên mới';
    modal.style.display = 'block';
};

// Đóng modal
document.getElementById('btnCancel').onclick = () => modal.style.display = 'none';

// Lưu dữ liệu (Thêm/Sửa)
studentForm.onsubmit = (e) => {
    e.preventDefault();
    const index = document.getElementById('editIndex').value;
    const newStudent = {
        id: document.getElementById('studentId').value,
        name: document.getElementById('fullName').value,
        dob: document.getElementById('dob').value,
        class: document.getElementById('className').value,
        email: document.getElementById('email').value,
        gpa: document.getElementById('gpa').value
    };

    if (index === '') students.push(newStudent);
    else students[index] = newStudent;

    localStorage.setItem('students', JSON.stringify(students));
    modal.style.display = 'none';
    renderStudents();
};

// Xóa
window.deleteStudent = (index) => {
    if (confirm('Bạn có chắc muốn xóa?')) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        renderStudents();
    }
};

// Sửa (Đưa dữ liệu lên form)
window.editStudent = (index) => {
    const s = students[index];
    document.getElementById('editIndex').value = index;
    document.getElementById('studentId').value = s.id;
    document.getElementById('fullName').value = s.name;
    document.getElementById('dob').value = s.dob;
    document.getElementById('className').value = s.class;
    document.getElementById('email').value = s.email;
    document.getElementById('gpa').value = s.gpa;
    document.getElementById('formTitle').innerText = 'Cập nhật sinh viên';
    modal.style.display = 'block';
};

renderStudents();