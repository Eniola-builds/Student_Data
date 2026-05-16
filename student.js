
let students = [];

// DOM Element references
const studentForm = document.getElementById('studentForm');
const studentNameInput = document.getElementById('studentName');
const studentGradeInput = document.getElementById('studentGrade');
const studentTableBody = document.getElementById('studentTableBody');
const averageGradeValue = document.getElementById('averageGradeValue');
const errorMessageDiv = document.getElementById('errorMessage');

// Load initial data from localStorage on startup (Bonus Feature)
window.addEventListener('DOMContentLoaded', () => {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
        updateUI();
    }
});

// 3. Event Handling: When the form is submitted / Add Student clicked
studentForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent standard page reload

    const name = studentNameInput.value.trim();
    const gradeText = studentGradeInput.value.trim();
    const grade = parseFloat(gradeText);

    // 4. Validation Rules
    if (name === "") {
        showError("The student name must not be empty.");
        return;
    }

    if (gradeText === "" || isNaN(grade) || grade < 0 || grade > 100) {
        showError("The grade must be a number between 0 and 100.");
        return;
    }

    // Hide error message if validation passes
    clearError();

    // Create student object exactly matched to requirements
    const newStudent = {
        id: Date.now(), // Unique ID using modern timestamping
        name: name,
        grade: grade
    };

    // Add student to the data array
    students.push(newStudent);

    // Save to localStorage (Bonus Feature)
    saveToLocalStorage();

    // Reset inputs and update the DOM immediately
    studentForm.reset();
    updateUI();
});

// Helper function to show custom validation messages
function showError(message) {
    errorMessageDiv.textContent = message;
    errorMessageDiv.style.display = 'block';
}

function clearError() {
    errorMessageDiv.style.display = 'none';
}

// Calculate the structural Average Grade
function calculateAverage() {
    if (students.length === 0) return 0;
    const total = students.reduce((sum, student) => sum + student.grade, 0);
    return (total / students.length).toFixed(1);
}

// Save the array state to localStorage
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}

// Core function to refresh the DOM table and calculations
function updateUI() {
    
    studentTableBody.innerHTML = '';

    const average = parseFloat(calculateAverage());
    averageGradeValue.textContent = average;

    
    students.forEach(student => {
        const tr = document.createElement('tr');

        // Bonus feature: Highlight rows that scored strictly above average
        if (students.length > 0 && student.grade > average) {
            tr.classList.add('above-average');
        }

        tr.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;

        studentTableBody.appendChild(tr);
    });
}

// Event Handling: When a Delete button is clicked
window.deleteStudent = function(id) {
    // Remove from array data structure
    students = students.filter(student => student.id !== id);
    
    // Sync array data change to localStorage
    saveToLocalStorage();
    
    // Reflect changes immediately in the DOM structure
    updateUI();
};