const apiBaseUrl = 'http://127.0.0.1:8010';

const studentList = document.getElementById('student-list');
const studentForm = document.getElementById('student-form');
const statusEl = document.getElementById('status');

async function loadStudents() {
  try {
    const response = await fetch(`${apiBaseUrl}/students`);
    if (!response.ok) throw new Error('Could not load students from the API.');

    const students = await response.json();
    renderStudents(students);
  } catch (error) {
    statusEl.textContent = error.message;
  }
}

function renderStudents(students) {
  if (!students.length) {
    studentList.innerHTML = '<tr><td colspan="4">No students found.</td></tr>';
    return;
  }

  studentList.innerHTML = students
    .map(
      (student) => `
        <tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.major}</td>
        </tr>
      `
    )
    .join('');
}

studentForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById('name').value.trim(),
    age: Number(document.getElementById('age').value),
    major: document.getElementById('major').value.trim(),
  };

  try {
    const response = await fetch(`${apiBaseUrl}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error('Unable to add student.');

    studentForm.reset();
    statusEl.textContent = 'Student added successfully.';
    await loadStudents();
  } catch (error) {
    statusEl.textContent = error.message;
  }
});

loadStudents();
