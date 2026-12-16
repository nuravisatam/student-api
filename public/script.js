
const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const message = document.getElementById('message');

const studentId = document.getElementById('studentId');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const submitBtn = document.getElementById('submitBtn');

// Display all students
async function loadStudents() {
    try {
        const response = await fetch('/students');
        const students = await response.json();

        studentList.innerHTML = '';

        students.forEach(student => {
            const row = document.createElement('tr');

            const idCell = document.createElement('td');
            idCell.textContent = student.id;

            const nameCell = document.createElement('td');
            nameCell.textContent = student.name;

            const ageCell = document.createElement('td');
            ageCell.textContent = student.age;

            const actionCell = document.createElement('td');

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'edit-btn';
            editBtn.onclick = () => editStudent(student);

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';
            deleteBtn.onclick = () => deleteStudent(student.id);

            actionCell.append(editBtn, deleteBtn);
            row.append(idCell, nameCell, ageCell, actionCell);

            studentList.appendChild(row);
        });
    } catch (error) {
        message.textContent = 'Unable to load students.';
    }
}

// Add or update student
studentForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);

    if (!name || !Number.isInteger(age) || age < 1 || age > 120) {
        message.textContent = 'Enter a valid name and age (1-120).';
        return;
    }

    const id = studentId.value;

    const url = id ? `/students/${id}` : '/students';
    const method = id ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, age })
        });

        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.message;
            return;
        }

        message.textContent = id
            ? 'Student updated successfully!'
            : 'Student added successfully!';

        studentForm.reset();
        studentId.value = '';
        submitBtn.textContent = 'Add Student';

        loadStudents();
    } catch (error) {
        message.textContent = 'Something went wrong.';
    }
});

// Edit student
function editStudent(student) {
    studentId.value = student.id;
    nameInput.value = student.name;
    ageInput.value = student.age;

    submitBtn.textContent = 'Update Student';
    message.textContent = 'Edit student details below.';
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }

    try {
        const response = await fetch(`/students/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        message.textContent = result.message;
        loadStudents();
    } catch (error) {
        message.textContent = 'Unable to delete student.';
    }
}

// Load students when page opens
loadStudents();
