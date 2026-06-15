// Grade Points
const GRADE_POINTS = {
    A: 5,
    B: 4,
    C: 3,
    D: 2,
    E: 1,
    F: 0
};

// Data Storage
let courses = JSON.parse(localStorage.getItem('courses')) || [];
let assignments = JSON.parse(localStorage.getItem('assignments')) || [];
let profile = JSON.parse(localStorage.getItem('profile')) || {
    name: 'Victor Aleje',
    matricNumber: '2021/001234',
    department: 'Computer Science',
    level: '200',
    profileImage: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663762193723/m7qHTwHATqQPwWpEDgqQgx/student-profile-placeholder-Jnzi47X4NEfpr8p37f9QUU.webp',
    email: 'chioma.okafor@student.edu.ng',
    phone: '+234 801 234 5678'
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProfile();
    updateDashboard();
    renderCourses();
    renderAssignments();
    updateTranscript();
    updateAssignmentCourseSelect();
    loadTheme();
    setupSidebar();
});

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    document.getElementById('theme-icon').textContent = isDarkMode ? '☀️' : '🌙';
}

function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('theme-icon').textContent = '☀️';
    }
}

// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('hidden');
}

function setupSidebar() {
    if (window.innerWidth >= 768) {
        document.getElementById('sidebar').classList.remove('hidden');
    }
}

window.addEventListener('resize', setupSidebar);

// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Mark nav button as active
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

    // Close sidebar on mobile
    if (window.innerWidth < 768) {
        document.getElementById('sidebar').classList.add('hidden');
    }
}

// Profile Functions
function loadProfile() {
    document.getElementById('student-name').textContent = profile.name;
    document.getElementById('profile-name').value = profile.name;
    document.getElementById('profile-matric').value = profile.matricNumber;
    document.getElementById('profile-department').value = profile.department;
    document.getElementById('profile-level').value = profile.level;
    document.getElementById('profile-email').value = profile.email;
    document.getElementById('profile-phone').value = profile.phone;
    document.getElementById('profile-image').src = profile.profileImage;
}

function saveProfile() {
    profile.name = document.getElementById('profile-name').value;
    profile.matricNumber = document.getElementById('profile-matric').value;
    profile.department = document.getElementById('profile-department').value;
    profile.level = document.getElementById('profile-level').value;
    profile.email = document.getElementById('profile-email').value;
    profile.phone = document.getElementById('profile-phone').value;

    localStorage.setItem('profile', JSON.stringify(profile));
    loadProfile();
    updateDashboard();
    updateTranscript();
    showToast('Profile updated successfully!', 'success');
}

function editProfileImage() {
    document.getElementById('image-url').value = profile.profileImage;
    document.getElementById('imageModal').classList.add('active');
}

function updateProfileImage() {
    const url = document.getElementById('image-url').value;
    if (url) {
        profile.profileImage = url;
        localStorage.setItem('profile', JSON.stringify(profile));
        loadProfile();
        closeModal('imageModal');
        showToast('Profile photo updated!', 'success');
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Course Functions
function addCourse() {
    const code = document.getElementById('course-code').value.trim();
    const title = document.getElementById('course-title').value.trim();
    const units = parseInt(document.getElementById('course-units').value);
    const lecturer = document.getElementById('course-lecturer').value.trim();
    const tutor = document.getElementById('course-tutor').value.trim();
    const grade = document.getElementById('course-grade').value;
    const semester = document.getElementById('course-semester').value;

    if (!code || !title || !units || units <= 0) {
        showToast('Please fill all required fields', 'error');
        return;
    }

    const course = {
        id: Date.now(),
        code,
        title,
        units,
        lecturer,
        tutor,
        grade,
        semester
    };

    courses.push(course);
    saveCourses();
    clearCourseForm();
    renderCourses();
    updateDashboard();
    updateAssignmentCourseSelect();
    updateTranscript();
    showToast('Course added successfully!', 'success');
}

function deleteCourse(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        courses = courses.filter(c => c.id !== courseId);
        assignments = assignments.filter(a => a.courseId !== courseId);
        saveCourses();
        saveAssignments();
        renderCourses();
        renderAssignments();
        updateDashboard();
        updateAssignmentCourseSelect();
        updateTranscript();
        showToast('Course deleted successfully!', 'success');
    }
}

function clearCourseForm() {
    document.getElementById('course-code').value = '';
    document.getElementById('course-title').value = '';
    document.getElementById('course-units').value = '';
    document.getElementById('course-lecturer').value = '';
    document.getElementById('course-tutor').value = '';
    document.getElementById('course-grade').value = 'A';
    document.getElementById('course-semester').value = '1';
}

function renderCourses() {
    const container = document.getElementById('courses-container');
    const recentContainer = document.getElementById('recent-courses-container');

    if (courses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon"><i class="fas fa-book-open"></i></div>
                <p>No courses added yet. Add your first course to get started!</p>
            </div>
        `;
        recentContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon"><i class="fas fa-book-open"></i></div>
                <p>No courses added yet. Start by adding your first course!</p>
            </div>
        `;
        return;
    }

    // Full courses grid
    container.innerHTML = `
        <div class="courses-grid">
            ${courses.map(course => `
                <div class="course-card">
                    <div class="course-header">
                        <div>
                            <div class="course-code">${course.code}</div>
                            <div class="course-title">${course.title}</div>
                        </div>
                        <div class="course-grade">${course.grade}</div>
                    </div>
                    <div class="course-details">
                        <div class="course-detail-row">
                            <span class="course-detail-label">Units:</span>
                            <span>${course.units}</span>
                        </div>
                        <div class="course-detail-row">
                            <span class="course-detail-label">Lecturer:</span>
                            <span>${course.lecturer || 'N/A'}</span>
                        </div>
                        <div class="course-detail-row">
                            <span class="course-detail-label">Tutor:</span>
                            <span>${course.tutor || 'N/A'}</span>
                        </div>
                        <div class="course-detail-row">
                            <span class="course-detail-label">Semester:</span>
                            <span>${course.semester === '1' ? 'First' : 'Second'}</span>
                        </div>
                    </div>
                    <div class="course-actions">
                        <button class="btn btn-secondary btn-sm" onclick="editCourse(${course.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteCourse(${course.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    // Recent courses (last 3)
    const recent = courses.slice(-3);
    recentContainer.innerHTML = `
        <div class="courses-grid">
            ${recent.map(course => `
                <div class="course-card">
                    <div class="course-header">
                        <div>
                            <div class="course-code">${course.code}</div>
                            <div class="course-title">${course.title}</div>
                        </div>
                        <div class="course-grade">${course.grade}</div>
                    </div>
                    <div class="course-details">
                        <div class="course-detail-row">
                            <span class="course-detail-label">Units:</span>
                            <span>${course.units}</span>
                        </div>
                        <div class="course-detail-row">
                            <span class="course-detail-label">Lecturer:</span>
                            <span>${course.lecturer || 'N/A'}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function editCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        document.getElementById('course-code').value = course.code;
        document.getElementById('course-title').value = course.title;
        document.getElementById('course-units').value = course.units;
        document.getElementById('course-lecturer').value = course.lecturer;
        document.getElementById('course-tutor').value = course.tutor;
        document.getElementById('course-grade').value = course.grade;
        document.getElementById('course-semester').value = course.semester;
        
        // Change button to update
        const btn = document.querySelector('#courses .card button');
        btn.textContent = '✏️ Update Course';
        btn.onclick = () => updateCourse(courseId);
    }
}

function updateCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        course.code = document.getElementById('course-code').value.trim();
        course.title = document.getElementById('course-title').value.trim();
        course.units = parseInt(document.getElementById('course-units').value);
        course.lecturer = document.getElementById('course-lecturer').value.trim();
        course.tutor = document.getElementById('course-tutor').value.trim();
        course.grade = document.getElementById('course-grade').value;
        course.semester = document.getElementById('course-semester').value;

        saveCourses();
        clearCourseForm();
        renderCourses();
        updateDashboard();
        updateTranscript();
        showToast('Course updated successfully!', 'success');

        // Reset button
        const btn = document.querySelector('#courses .card button');
        btn.textContent = '➕ Add Course';
        btn.onclick = addCourse;
    }
}

// Assignment Functions
function addAssignment() {
    const courseId = document.getElementById('assignment-course').value;
    const title = document.getElementById('assignment-title').value.trim();
    const score = parseFloat(document.getElementById('assignment-score').value);
    const totalScore = parseFloat(document.getElementById('assignment-total-score').value);

    if (!courseId || !title || !score) {
        showToast('Please fill all required fields', 'error');
        return;
    }

    const assignment = {
        id: Date.now(),
        courseId: parseInt(courseId),
        title,
        dueDate: document.getElementById('assignment-due-date').value,
        submissionDate: document.getElementById('assignment-submission-date').value,
        score,
        totalScore,
        feedback: document.getElementById('assignment-feedback').value
    };

    assignments.push(assignment);
    saveAssignments();
    clearAssignmentForm();
    renderAssignments();
    updateDashboard();
    updateTranscript();
    showToast('Assignment recorded successfully!', 'success');
}

function deleteAssignment(assignmentId) {
    if (confirm('Are you sure you want to delete this assignment?')) {
        assignments = assignments.filter(a => a.id !== assignmentId);
        saveAssignments();
        renderAssignments();
        updateDashboard();
        updateTranscript();
        showToast('Assignment deleted successfully!', 'success');
    }
}

function clearAssignmentForm() {
    document.getElementById('assignment-course').value = '';
    document.getElementById('assignment-title').value = '';
    document.getElementById('assignment-due-date').value = '';
    document.getElementById('assignment-submission-date').value = '';
    document.getElementById('assignment-score').value = '';
    document.getElementById('assignment-total-score').value = '100';
    document.getElementById('assignment-feedback').value = '';
}

function renderAssignments() {
    const container = document.getElementById('assignments-container');
    const recentContainer = document.getElementById('recent-assignments-container');

    if (assignments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon"><i class="fas fa-file-alt"></i></div>
                <p>No assignments recorded yet. Start tracking your assignments!</p>
            </div>
        `;
        recentContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon"><i class="fas fa-file-alt"></i></div>
                <p>No assignments recorded yet.</p>
            </div>
        `;
        return;
    }

    // Full assignments list
    container.innerHTML = assignments.map(assignment => {
        const course = courses.find(c => c.id === assignment.courseId);
        const percentage = (assignment.score / assignment.totalScore * 100).toFixed(1);
        const statusColor = percentage >= 80 ? '#10b981' : percentage >= 60 ? '#3b82f6' : '#f97316';

        return `
            <div class="assignment-item">
                <div class="assignment-header">
                    <div>
                        <div class="assignment-title">${assignment.title}</div>
                        <div class="assignment-course">${course ? course.code + ' - ' + course.title : 'Unknown Course'}</div>
                    </div>
                    <button class="btn btn-danger btn-sm" onclick="deleteAssignment(${assignment.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="assignment-details">
                    <div class="assignment-detail">
                        <div class="assignment-detail-label">Score</div>
                        <div class="assignment-detail-value">${assignment.score}/${assignment.totalScore}</div>
                    </div>
                    <div class="assignment-detail">
                        <div class="assignment-detail-label">Percentage</div>
                        <div class="assignment-detail-value" style="color: ${statusColor};">${percentage}%</div>
                    </div>
                    ${assignment.dueDate ? `
                        <div class="assignment-detail">
                            <div class="assignment-detail-label">Due Date</div>
                            <div class="assignment-detail-value">${new Date(assignment.dueDate).toLocaleDateString('en-NG')}</div>
                        </div>
                    ` : ''}
                    ${assignment.submissionDate ? `
                        <div class="assignment-detail">
                            <div class="assignment-detail-label">Submitted</div>
                            <div class="assignment-detail-value">${new Date(assignment.submissionDate).toLocaleDateString('en-NG')}</div>
                        </div>
                    ` : ''}
                </div>
                ${assignment.feedback ? `
                    <div class="assignment-feedback">
                        <strong>Feedback:</strong> ${assignment.feedback}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    // Recent assignments (last 5)
    const recent = assignments.slice(-5);
    recentContainer.innerHTML = recent.map(assignment => {
        const course = courses.find(c => c.id === assignment.courseId);
        const percentage = (assignment.score / assignment.totalScore * 100).toFixed(1);

        return `
            <div class="assignment-item">
                <div class="assignment-header">
                    <div>
                        <div class="assignment-title">${assignment.title}</div>
                        <div class="assignment-course">${course ? course.code + ' - ' + course.title : 'Unknown Course'}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 2rem; font-size: 0.875rem;">
                    <span>Score: <strong>${assignment.score}/${assignment.totalScore}</strong></span>
                    <span>Percentage: <strong style="color: #f59e0b;">${percentage}%</strong></span>
                </div>
            </div>
        `;
    }).join('');
}

function updateAssignmentCourseSelect() {
    const select = document.getElementById('assignment-course');
    select.innerHTML = '<option value="">Select course</option>' + courses.map(course => 
        `<option value="${course.id}">${course.code} - ${course.title}</option>`
    ).join('');
}

// Dashboard Functions
function calculateGPA() {
    if (courses.length === 0) return '0.00';
    const totalPoints = courses.reduce((sum, course) => {
        return sum + (GRADE_POINTS[course.grade] || 0) * course.units;
    }, 0);
    const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);
    return totalUnits > 0 ? (totalPoints / totalUnits).toFixed(2) : '0.00';
}

function getStanding(gpa) {
    const g = parseFloat(gpa);
    if (g >= 4.5) return 'First Class';
    if (g >= 3.5) return 'Second Class Upper';
    if (g >= 2.4) return 'Second Class Lower';
    if (g >= 1.5) return 'Third Class';
    return 'Pass';
}

function getStandingClass(standing) {
    switch (standing) {
        case 'First Class': return 'standing-first';
        case 'Second Class Upper': return 'standing-second-upper';
        case 'Second Class Lower': return 'standing-second-lower';
        case 'Third Class': return 'standing-third';
        default: return 'standing-pass';
    }
}

function updateDashboard() {
    const gpa = calculateGPA();
    const standing = getStanding(gpa);
    const totalUnits = courses.reduce((sum, c) => sum + c.units, 0);

    document.getElementById('gpa-display').textContent = gpa;
    document.getElementById('cgpa-display').textContent = gpa;
    document.getElementById('course-count').textContent = courses.length;
    document.getElementById('total-units').textContent = totalUnits;
    
    const standingBadge = document.getElementById('standing-display');
    standingBadge.textContent = standing;
    standingBadge.className = 'standing-badge ' + getStandingClass(standing);

    document.getElementById('student-name').textContent = profile.name;
}

// Transcript Functions
function updateTranscript() {
    const gpa = calculateGPA();
    const standing = getStanding(gpa);

    document.getElementById('transcript-name').textContent = profile.name;
    document.getElementById('transcript-matric').textContent = profile.matricNumber;
    document.getElementById('transcript-department').textContent = profile.department;
    document.getElementById('transcript-level').textContent = profile.level + ' Level';
    document.getElementById('transcript-gpa').textContent = gpa;
    document.getElementById('transcript-cgpa').textContent = gpa;
    document.getElementById('transcript-courses').textContent = courses.length;

    const standingBadge = document.getElementById('transcript-standing');
    standingBadge.textContent = standing;
    standingBadge.className = 'standing-badge ' + getStandingClass(standing);

    // Render courses table
    const tableContainer = document.getElementById('transcript-table-container');
    if (courses.length === 0) {
        tableContainer.innerHTML = '<p style="color: var(--muted-light); text-align: center; padding: 2rem;">No courses to display</p>';
    } else {
        tableContainer.innerHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Title</th>
                        <th style="text-align: center;">Units</th>
                        <th style="text-align: center;">Grade</th>
                        <th style="text-align: center;">Points</th>
                        <th>Lecturer</th>
                    </tr>
                </thead>
                <tbody>
                    ${courses.map(course => `
                        <tr>
                            <td><strong>${course.code}</strong></td>
                            <td>${course.title}</td>
                            <td style="text-align: center;">${course.units}</td>
                            <td style="text-align: center; color: #f59e0b; font-weight: 700;">${course.grade}</td>
                            <td style="text-align: center; font-weight: 600;">${(GRADE_POINTS[course.grade] * course.units).toFixed(1)}</td>
                            <td>${course.lecturer || 'N/A'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
}

function exportTranscript() {
    const gpa = parseFloat(calculateGPA());
    const standing = getStanding(gpa);
    const totalUnits = courses.reduce((sum, c) => sum + c.units, 0);

    const transcript = {
        studentProfile: profile,
        academicSummary: {
            gpa: gpa.toFixed(2),
            cgpa: gpa.toFixed(2),
            academicStanding: standing,
            totalUnitsCompleted: totalUnits,
            totalCoursesCompleted: courses.length
        },
        courses: courses,
        assignments: assignments,
        exportDate: new Date().toLocaleDateString('en-NG')
    };

    const blob = new Blob([JSON.stringify(transcript, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.matricNumber}_transcript.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Transcript exported successfully!', 'success');
}

// Storage Functions
function saveCourses() {
    localStorage.setItem('courses', JSON.stringify(courses));
}

function saveAssignments() {
    localStorage.setItem('assignments', JSON.stringify(assignments));
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i> ${message}`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
