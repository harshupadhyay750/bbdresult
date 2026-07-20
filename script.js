/**
 * BBD University Result Portal Clone - Logic & Database Controller
 */

// 1. INITIAL SEED DATABASE (Loaded if localStorage is empty)
const DEFAULT_STUDENT_DB = [
    {
        rollNo: "1210673026",
        enrollNo: "BBDU1210673026",
        name: "Rahul Sharma",
        fatherName: "Suresh Kumar Sharma",
        motherName: "Sunita Sharma",
        school: "School of Computer Applications",
        course: "MCA (Master of Computer Applications)",
        semester: "IV Semester / II Year",
        status: "REGULAR",
        sessionYear: "2025-2026",
        cgpa: 8.42,
        photo: "images/student_rahul.png",
        subjects: [
            { code: "MCA-401", title: "Advanced Web Technology", credits: 4, grade: "A+" },
            { code: "MCA-402", title: "Machine Learning", credits: 4, grade: "O" },
            { code: "MCA-403", title: "Cloud Computing", credits: 4, grade: "A" },
            { code: "MCA-404", title: "Mobile Application Development", credits: 4, grade: "B+" },
            { code: "MCA-405", title: "Digital Image Processing", credits: 4, grade: "A+" },
            { code: "MCA-406", title: "Seminar & Project-II", credits: 4, grade: "O" }
        ]
    },
    {
        rollNo: "1220101015",
        enrollNo: "BBDU1220101015",
        name: "Priya Patel",
        fatherName: "Rajesh Patel",
        motherName: "Meena Patel",
        school: "School of Engineering",
        course: "B.Tech Computer Science & Engineering",
        semester: "VI Semester / III Year",
        status: "REGULAR",
        sessionYear: "2025-2026",
        cgpa: 9.15,
        photo: "images/student_priya.png",
        subjects: [
            { code: "TCS-601", title: "Compiler Design", credits: 4, grade: "A" },
            { code: "TCS-602", title: "Computer Networks", credits: 4, grade: "A+" },
            { code: "TCS-603", title: "Software Engineering", credits: 3, grade: "O" },
            { code: "TCS-604", title: "Data Mining & Analytics", credits: 3, grade: "B+" },
            { code: "TCS-605", title: "Artificial Intelligence", credits: 4, grade: "A" },
            { code: "PCS-651", title: "Networks & Compiler Lab", credits: 2, grade: "O" },
            { code: "PCS-652", title: "Software Engineering Lab", credits: 2, grade: "A+" },
            { code: "PCS-653", title: "Mini Project", credits: 2, grade: "O" }
        ]
    },
    {
        rollNo: "1230264018",
        enrollNo: "BBDU1230264018",
        name: "Amit Kumar",
        fatherName: "Sanjay Kumar",
        motherName: "Kiran Kumar",
        school: "School of Management",
        course: "MBA (Master of Business Administration)",
        semester: "II Semester / I Year",
        status: "REGULAR",
        sessionYear: "2025-2026",
        cgpa: 7.25,
        photo: "images/student_amit.png",
        subjects: [
            { code: "MBA-201", title: "Human Resource Management", credits: 3, grade: "B" },
            { code: "MBA-202", title: "Financial Management", credits: 3, grade: "A" },
            { code: "MBA-203", title: "Marketing Management", credits: 3, grade: "B+" },
            { code: "MBA-204", title: "Operations Research", credits: 3, grade: "C" },
            { code: "MBA-205", title: "Research Methodology", credits: 3, grade: "B+" },
            { code: "MBA-206", title: "Management Information Systems", credits: 3, grade: "A" }
        ]
    },
    {
        rollNo: "1240103002",
        enrollNo: "BBDU1240103002",
        name: "Sneha Singh",
        fatherName: "Vijay Singh",
        motherName: "Anita Singh",
        school: "School of Humanities",
        course: "BBA (Bachelor of Business Administration)",
        semester: "VI Semester / III Year",
        status: "REGULAR",
        sessionYear: "2025-2026",
        cgpa: 8.65,
        photo: "images/student_sneha.png",
        subjects: [
            { code: "BBA-601", title: "Strategic Management", credits: 3, grade: "A+" },
            { code: "BBA-602", title: "E-Commerce", credits: 3, grade: "O" },
            { code: "BBA-603", title: "International Business", credits: 3, grade: "A" },
            { code: "BBA-604", title: "Auditing", credits: 3, grade: "B+" },
            { code: "BBA-605", title: "Financial Services", credits: 3, grade: "B" },
            { code: "BBA-606", title: "Major Project & Viva Voce", credits: 6, grade: "O" }
        ]
    },
    {
        rollNo: "1220684563",
        enrollNo: "12294754324",
        name: "Pranjal Singh",
        fatherName: "Prafulla Singh",
        motherName: "Neelam Singh",
        school: "School of Management",
        course: "Integrated MBA (BBA & MBA)",
        semester: "VI Semester / III Year",
        status: "RG",
        sessionYear: "2025-2026",
        cgpa: 8.78,
        sgpa: 8.78,
        declarationDate: "23/06/2026",
        photo: "images/student_rahul.png",
        subjects: [
            { code: "BBA301", title: "Strategic Management", credits: 4, grade: "A", eseObt: 53, eseMax: 60, ciaObt: 38, ciaMax: 40, totalObt: 91, totalMax: 100 },
            { code: "BBA302", title: "Financial Services & Markets", credits: 4, grade: "A", eseObt: 52, eseMax: 60, ciaObt: 37, ciaMax: 40, totalObt: 89, totalMax: 100 },
            { code: "BBA103", title: "Business Communication & Ethics", credits: 4, grade: "A", eseObt: 50, eseMax: 60, ciaObt: 36, ciaMax: 40, totalObt: 86, totalMax: 100 },
            { code: "BBA304", title: "International Business Environment", credits: 4, grade: "A", eseObt: 54, eseMax: 60, ciaObt: 39, ciaMax: 40, totalObt: 93, totalMax: 100 },
            { code: "BBA305", title: "Entrepreneurship Development", credits: 4, grade: "A", eseObt: 48, eseMax: 60, ciaObt: 35, ciaMax: 40, totalObt: 83, totalMax: 100 },
            { code: "MBA106", title: "Managerial Economics & Strategy", credits: 4, grade: "A", eseObt: 49, eseMax: 60, ciaObt: 34, ciaMax: 40, totalObt: 83, totalMax: 100 },
            { code: "GE37107", title: "Generic Elective - Research Methods", credits: 4, grade: "A", eseObt: 51, eseMax: 60, ciaObt: 37, ciaMax: 40, totalObt: 88, totalMax: 100 },
            { code: "GP3501", title: "General Proficiency & Skill Dev", credits: 1, grade: "B+", eseObt: 65, eseMax: 80, ciaObt: 18, ciaMax: 20, totalObt: 83, totalMax: 100 },
            { code: "GE36210", title: "Generic Elective - E-Commerce", credits: 3, grade: "B+", eseObt: 48, eseMax: 60, ciaObt: 33, ciaMax: 40, totalObt: 81, totalMax: 100 }
        ]
    }
];

// Grade to Points Scale Mapping
const GRADE_POINTS = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "P": 4,
    "F": 0,
    "Ab": 0
};

// Global App States
let studentDB = [];
let currentCaptcha = "";
let editStudentIndex = -1; // -1 means adding new student, >=0 means editing existing

// DOM Element Selectors
const searchSection = document.getElementById("search-section");
const resultDisplaySection = document.getElementById("result-display-section");
const searchForm = document.getElementById("result-search-form");
const rollInput = document.getElementById("student-roll-no");
const nameInput = document.getElementById("student-name");
const motherInput = document.getElementById("student-mother-name");
const sessionInput = document.getElementById("exam-session");
const captchaInput = document.getElementById("captcha-input");
const captchaBoxDisplay = document.getElementById("captcha-box-display");
const refreshCaptchaBtn = document.getElementById("refresh-captcha-btn");
const quickFillBadges = document.getElementById("quick-fill-badges");

const backToSearchBtn = document.getElementById("back-to-search-btn");
const printMarksheetBtn = document.getElementById("print-marksheet-btn");
const marksheetContainer = document.getElementById("marksheet-container");
const toastContainer = document.getElementById("toast-container");

const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeSunIcon = document.getElementById("theme-sun-icon");
const themeMoonIcon = document.getElementById("theme-moon-icon");

// Admin Selectors
const adminTriggerBtn = document.getElementById("admin-trigger-btn");
const adminDrawer = document.getElementById("admin-drawer");
const adminCloseBtn = document.getElementById("admin-close-btn");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const resetDbBtn = document.getElementById("reset-db-btn");
const adminAddStudentForm = document.getElementById("admin-add-student-form");
const adminSubjectRowsContainer = document.getElementById("admin-subject-rows-container");
const adminAddSubjectRowBtn = document.getElementById("admin-add-subject-row");
const adminStudentList = document.getElementById("admin-student-list");
const adminSaveStudentBtn = document.getElementById("admin-save-student-btn");
const adminCancelAddBtn = document.getElementById("admin-cancel-add-btn");

// Admin Tabs
const tabBtnDb = document.getElementById("tab-btn-db");
const tabBtnAdd = document.getElementById("tab-btn-add");
const tabBtnStats = document.getElementById("tab-btn-stats");
const tabPaneDb = document.getElementById("tab-pane-db");
const tabPaneAdd = document.getElementById("tab-pane-add");
const tabPaneStats = document.getElementById("tab-pane-stats");

// Analytics Stats
const statTotalStudents = document.getElementById("stat-total-students");
const statPassRate = document.getElementById("stat-pass-rate");
const statAvgSgpa = document.getElementById("stat-avg-sgpa");
const statTopSgpa = document.getElementById("stat-top-sgpa");
const gradeChartList = document.getElementById("grade-chart-list");

// 2. HELPER FUNCTIONS
function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast-msg ${type}`;
    
    let icon = "";
    if (type === "success") icon = "&#9989;";
    else if (type === "error") icon = "&#10060;";
    else icon = "&#8505;";

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Dynamic CAPTCHA Generator
function generateCaptcha() {
    const chars = "ABCDEFGHJKLMNOPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz023456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    currentCaptcha = captcha;
    
    // Render Captcha with distortion angles for realism
    captchaBoxDisplay.innerHTML = '<span class="captcha-noise"></span>';
    captcha.split('').forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        const angle = Math.floor(Math.random() * 30) - 15; // rotate between -15deg and +15deg
        span.style.setProperty('--angle', `${angle}deg`);
        captchaBoxDisplay.appendChild(span);
    });
}

// Calculate SGPA for a student profile
function computeStudentResult(student) {
    let totalCredits = 0;
    let weightedPoints = 0;
    let hasFail = false;
    
    student.subjects.forEach(sub => {
        const credits = Number(sub.credits);
        const gradePoint = GRADE_POINTS[sub.grade] || 0;
        
        if (sub.grade === "F" || sub.grade === "Ab") {
            hasFail = true;
        }
        
        totalCredits += credits;
        weightedPoints += (credits * gradePoint);
    });
    
    const sgpa = student.sgpa !== undefined ? student.sgpa : (totalCredits > 0 ? Number((weightedPoints / totalCredits).toFixed(2)) : 0);
    
    let status = "PASS";
    if (hasFail) {
        status = "PCP"; // Promoted with Carry-over Papers
    }
    
    return {
        sgpa: Number(sgpa.toFixed(2)),
        totalCredits,
        status
    };
}

// Load & Save Database State
function initDatabase() {
    const savedDb = localStorage.getItem("bbdu_student_db");
    if (savedDb) {
        studentDB = JSON.parse(savedDb);
        // Ensure all default students exist or are updated in studentDB
        DEFAULT_STUDENT_DB.forEach(defStudent => {
            const index = studentDB.findIndex(s => s.rollNo === defStudent.rollNo);
            if (index === -1) {
                studentDB.push(defStudent);
            } else {
                studentDB[index] = defStudent;
            }
        });
        localStorage.setItem("bbdu_student_db", JSON.stringify(studentDB));
    } else {
        studentDB = [...DEFAULT_STUDENT_DB];
        localStorage.setItem("bbdu_student_db", JSON.stringify(studentDB));
    }
    renderQuickFill();
    updateAdminTable();
    updateAnalytics();
}

function saveDatabase() {
    localStorage.setItem("bbdu_student_db", JSON.stringify(studentDB));
    renderQuickFill();
    updateAdminTable();
    updateAnalytics();
}

// Render Quick-Fill Sandbox badges
function renderQuickFill() {
    quickFillBadges.innerHTML = "";
    studentDB.forEach(student => {
        const badge = document.createElement("button");
        badge.type = "button";
        badge.className = "quick-badge";
        const photoSrc = student.photo || "images/student_rahul.png";
        badge.innerHTML = `<img src="${photoSrc}" class="badge-avatar" alt="${student.name}"> <span>${student.name}</span> <small>(${student.rollNo})</small>`;
        badge.addEventListener("click", () => {
            rollInput.value = student.rollNo;
            nameInput.value = student.name;
            motherInput.value = student.motherName;
            
            // Trigger focus effects on inputs
            [rollInput, nameInput, motherInput].forEach(inp => {
                inp.dispatchEvent(new Event("input"));
            });
            showToast(`Autofilled details for ${student.name}!`, "success");
        });
        quickFillBadges.appendChild(badge);
    });
}

// Render Marksheet Values into the Official UI Card
function displayMarksheet(student) {
    const calculation = computeStudentResult(student);
    
    // Set text elements
    document.getElementById("ms-roll-no").innerText = student.rollNo;
    document.getElementById("ms-enroll-no").innerText = student.enrollNo || `BBDU${student.rollNo}`;
    document.getElementById("ms-student-name").innerText = student.name.toUpperCase();
    document.getElementById("ms-father-name").innerText = (student.fatherName || "N/A").toUpperCase();
    document.getElementById("ms-mother-name").innerText = student.motherName.toUpperCase();
    document.getElementById("ms-school").innerText = (student.school || "School of Computer Applications").toUpperCase();
    document.getElementById("ms-course").innerText = student.course.toUpperCase();
    document.getElementById("ms-semester").innerText = student.semester.toUpperCase();
    document.getElementById("ms-status").innerText = (student.status || "REGULAR").toUpperCase();
    document.getElementById("ms-session").innerText = student.sessionYear || "2025-2026";
    
    // Set headers
    const selectedSession = sessionInput.value;
    document.getElementById("marksheet-session-title").innerText = `GRADE CARD - ${selectedSession.toUpperCase()}`;
    
    // Dynamic serial number and declaration date based on session
    const uniqueHash = Math.abs(student.rollNo.split('').reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a }, 0));
    const sNo = 80000 + (uniqueHash % 19999);
    document.getElementById("marksheet-serial-no").innerText = `S.No: BBDU/2026/${sNo}`;
    
    let decDate = student.declarationDate || "June 28, 2026";
    if (!student.declarationDate) {
        if (selectedSession.includes("Dec")) {
            decDate = "January 15, 2026";
        } else if (selectedSession.includes("2025")) {
            decDate = "June 24, 2025";
        }
    }
    document.getElementById("ms-declaration-date").innerText = decDate;
    
    // Build Subject Table Header & Rows
    const table = document.getElementById("ms-table");
    const hasDetailedMarks = student.subjects.some(sub => sub.eseObt !== undefined);
    
    let thead = table.querySelector("thead");
    if (!thead) {
        thead = document.createElement("thead");
        table.appendChild(thead);
    }
    
    if (hasDetailedMarks) {
        thead.innerHTML = `
            <tr>
                <th style="width: 12%;">Subject Code</th>
                <th style="width: 32%;">Subject Title</th>
                <th class="text-center" style="width: 12%;">ESE Marks</th>
                <th class="text-center" style="width: 12%;">CIA Marks</th>
                <th class="text-center" style="width: 12%;">Total Marks</th>
                <th class="text-center" style="width: 8%;">Credit</th>
                <th class="text-center" style="width: 12%;">Grade</th>
            </tr>
        `;
    } else {
        thead.innerHTML = `
            <tr>
                <th style="width: 15%;">Course Code</th>
                <th style="width: 45%;">Course Title</th>
                <th class="text-center" style="width: 10%;">Credits</th>
                <th class="text-center" style="width: 15%;">Letter Grade</th>
                <th class="text-center" style="width: 15%;">Grade Point</th>
            </tr>
        `;
    }

    const tbody = document.getElementById("ms-table-body");
    tbody.innerHTML = "";
    
    let sumEseObt = 0, sumEseMax = 0;
    let sumCiaObt = 0, sumCiaMax = 0;
    let sumTotalObt = 0, sumTotalMax = 0;
    
    student.subjects.forEach(sub => {
        const row = document.createElement("tr");
        const gradePoint = GRADE_POINTS[sub.grade] !== undefined ? GRADE_POINTS[sub.grade] : 0;
        
        if (hasDetailedMarks) {
            const eseStr = sub.eseObt !== undefined ? `${sub.eseObt} / ${sub.eseMax}` : "-";
            const ciaStr = sub.ciaObt !== undefined ? `${sub.ciaObt} / ${sub.ciaMax}` : "-";
            const totStr = sub.totalObt !== undefined ? `${sub.totalObt} / ${sub.totalMax}` : "-";
            
            if (sub.eseObt !== undefined) { sumEseObt += sub.eseObt; sumEseMax += sub.eseMax; }
            if (sub.ciaObt !== undefined) { sumCiaObt += sub.ciaObt; sumCiaMax += sub.ciaMax; }
            if (sub.totalObt !== undefined) { sumTotalObt += sub.totalObt; sumTotalMax += sub.totalMax; }
            
            row.innerHTML = `
                <td><strong>${sub.code}</strong></td>
                <td>${sub.title}</td>
                <td class="text-center">${eseStr}</td>
                <td class="text-center">${ciaStr}</td>
                <td class="text-center"><strong>${totStr}</strong></td>
                <td class="text-center">${sub.credits}</td>
                <td class="text-center">
                    <span class="grade-badge grade-${sub.grade.replace('+', 'p')}">${sub.grade}</span>
                </td>
            `;
        } else {
            row.innerHTML = `
                <td><strong>${sub.code}</strong></td>
                <td>${sub.title}</td>
                <td class="text-center">${sub.credits}</td>
                <td class="text-center">
                    <span class="grade-badge grade-${sub.grade.replace('+', 'p')}">${sub.grade}</span>
                </td>
                <td class="text-center">${gradePoint}</td>
            `;
        }
        tbody.appendChild(row);
    });

    if (hasDetailedMarks) {
        const summaryRow = document.createElement("tr");
        summaryRow.style.fontWeight = "bold";
        summaryRow.style.backgroundColor = "var(--bg-surface-alt)";
        summaryRow.innerHTML = `
            <td colspan="2"><strong>Total Marks</strong></td>
            <td class="text-center"><strong>${sumEseObt} / ${sumEseMax}</strong></td>
            <td class="text-center"><strong>${sumCiaObt} / ${sumCiaMax}</strong></td>
            <td class="text-center"><strong>${sumTotalObt} / ${sumTotalMax}</strong></td>
            <td class="text-center"><strong>${calculation.totalCredits}</strong></td>
            <td class="text-center">-</td>
        `;
        tbody.appendChild(summaryRow);
    }
    
    // Summary aggregation values
    document.getElementById("ms-total-credits").innerText = calculation.totalCredits;
    document.getElementById("ms-sgpa").innerText = calculation.sgpa;
    document.getElementById("ms-cgpa").innerText = student.cgpa ? student.cgpa.toFixed(2) : calculation.sgpa;
    
    const statusVal = document.getElementById("ms-result-status");
    statusVal.innerText = calculation.status;
    
    if (calculation.status === "PASS") {
        statusVal.className = "metric-val pass";
    } else {
        statusVal.className = "metric-val fail";
    }
    
    // Smooth Transition Screen Effects
    searchSection.style.display = "none";
    resultDisplaySection.style.display = "flex";
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 3. ADMIN PANEL INTERFACE CONTROLLERS
function switchTab(activeTab) {
    // Buttons
    tabBtnDb.classList.remove("active");
    tabBtnAdd.classList.remove("active");
    tabBtnStats.classList.remove("active");
    
    // Panes
    tabPaneDb.classList.remove("active");
    tabPaneAdd.classList.remove("active");
    tabPaneStats.classList.remove("active");
    
    if (activeTab === "db") {
        tabBtnDb.classList.add("active");
        tabPaneDb.classList.add("active");
    } else if (activeTab === "add") {
        tabBtnAdd.classList.add("active");
        tabPaneAdd.classList.add("active");
        // Reset label form state if adding new student
        if (editStudentIndex === -1) {
            document.getElementById("admin-add-student-form").reset();
            adminSubjectRowsContainer.innerHTML = "";
            adminSaveStudentBtn.innerText = "Save Student Record";
            tabBtnAdd.innerText = "Add Student";
            // Pre-add 3 empty course rows
            addEmptySubjectRow();
            addEmptySubjectRow();
            addEmptySubjectRow();
        } else {
            tabBtnAdd.innerText = "Edit Student";
            adminSaveStudentBtn.innerText = "Update Record";
        }
    } else if (activeTab === "stats") {
        tabBtnStats.classList.add("active");
        tabPaneStats.classList.add("active");
        updateAnalytics();
    }
}

// Subject row controls inside Add Form
function addEmptySubjectRow(code = "", title = "", credits = 4, grade = "O") {
    const row = document.createElement("div");
    row.className = "subject-row-input";
    row.innerHTML = `
        <input type="text" class="admin-input sub-code" placeholder="Code" value="${code}" required>
        <input type="text" class="admin-input sub-title" placeholder="Course Title" value="${title}" required>
        <input type="number" class="admin-input sub-credits" placeholder="Cr" min="1" max="10" value="${credits}" required>
        <select class="admin-input sub-grade" required>
            <option value="O" ${grade === 'O' ? 'selected' : ''}>O</option>
            <option value="A+" ${grade === 'A+' ? 'selected' : ''}>A+</option>
            <option value="A" ${grade === 'A' ? 'selected' : ''}>A</option>
            <option value="B+" ${grade === 'B+' ? 'selected' : ''}>B+</option>
            <option value="B" ${grade === 'B' ? 'selected' : ''}>B</option>
            <option value="C" ${grade === 'C' ? 'selected' : ''}>C</option>
            <option value="P" ${grade === 'P' ? 'selected' : ''}>P</option>
            <option value="F" ${grade === 'F' ? 'selected' : ''}>F</option>
            <option value="Ab" ${grade === 'Ab' ? 'selected' : ''}>Ab</option>
        </select>
    `;
    
    // Add close button to delete row if row count > 1
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "db-btn delete";
    removeBtn.innerHTML = "&times;";
    removeBtn.style.padding = "0.2rem 0.5rem";
    removeBtn.style.height = "100%";
    removeBtn.style.fontSize = "1rem";
    
    removeBtn.addEventListener("click", () => {
        row.remove();
    });
    
    row.appendChild(removeBtn);
    adminSubjectRowsContainer.appendChild(row);
}

// Update Admin Data Table List
function updateAdminTable() {
    adminStudentList.innerHTML = "";
    studentDB.forEach((student, index) => {
        const calc = computeStudentResult(student);
        const row = document.createElement("tr");
        
        row.innerHTML = `
            <td><strong>${student.rollNo}</strong></td>
            <td>${student.name}</td>
            <td>${student.course.split(' ')[0]}</td>
            <td><strong>${calc.sgpa}</strong></td>
            <td>
                <div class="db-actions">
                    <button type="button" class="db-btn use" title="Load results on portal">Load</button>
                    <button type="button" class="db-btn edit" title="Edit student marks">Edit</button>
                    <button type="button" class="db-btn delete" title="Delete record">Del</button>
                </div>
            </td>
        `;
        
        // Wire actions
        row.querySelector(".use").addEventListener("click", () => {
            rollInput.value = student.rollNo;
            nameInput.value = student.name;
            motherInput.value = student.motherName;
            [rollInput, nameInput, motherInput].forEach(i => i.dispatchEvent(new Event("input")));
            closeAdminDrawer();
            showToast(`Autofilled ${student.name}'s profile. Submit form to check!`, "success");
        });
        
        row.querySelector(".edit").addEventListener("click", () => {
            editStudentIndex = index;
            loadStudentIntoForm(student);
            switchTab("add");
        });
        
        row.querySelector(".delete").addEventListener("click", () => {
            if (confirm(`Are you sure you want to delete the student "${student.name}"?`)) {
                studentDB.splice(index, 1);
                saveDatabase();
                showToast("Student deleted successfully.", "success");
            }
        });
        
        adminStudentList.appendChild(row);
    });
}

// Populate Add/Edit Student form fields
function loadStudentIntoForm(student) {
    document.getElementById("admin-roll").value = student.rollNo;
    document.getElementById("admin-enroll").value = student.enrollNo || "";
    document.getElementById("admin-name").value = student.name;
    document.getElementById("admin-father").value = student.fatherName || "";
    document.getElementById("admin-mother").value = student.motherName;
    document.getElementById("admin-school").value = student.school || "";
    document.getElementById("admin-course").value = student.course;
    document.getElementById("admin-sem").value = student.semester;
    document.getElementById("admin-session").value = student.sessionYear || "";
    
    // Load subjects
    adminSubjectRowsContainer.innerHTML = "";
    student.subjects.forEach(sub => {
        addEmptySubjectRow(sub.code, sub.title, sub.credits, sub.grade);
    });
}

// Update system statistics and metrics graphs
function updateAnalytics() {
    if (studentDB.length === 0) {
        statTotalStudents.innerText = "0";
        statPassRate.innerText = "0%";
        statAvgSgpa.innerText = "0.00";
        statTopSgpa.innerText = "0.00";
        gradeChartList.innerHTML = "<p style='font-size:0.8rem; text-align:center; color:var(--text-muted); padding:1rem;'>No student data available</p>";
        return;
    }
    
    let total = studentDB.length;
    let passes = 0;
    let sumSgpa = 0;
    let topSgpa = 0;
    
    // Grade counters
    const gradeCounts = { O: 0, "A+": 0, A: 0, "B+": 0, B: 0, C: 0, P: 0, F: 0, Ab: 0 };
    let totalSubjects = 0;
    
    studentDB.forEach(student => {
        const calc = computeStudentResult(student);
        if (calc.status === "PASS") passes++;
        sumSgpa += calc.sgpa;
        if (calc.sgpa > topSgpa) topSgpa = calc.sgpa;
        
        student.subjects.forEach(sub => {
            if (gradeCounts[sub.grade] !== undefined) {
                gradeCounts[sub.grade]++;
                totalSubjects++;
            }
        });
    });
    
    // Set text outputs
    statTotalStudents.innerText = total;
    statPassRate.innerText = `${Math.round((passes / total) * 100)}%`;
    statAvgSgpa.innerText = (sumSgpa / total).toFixed(2);
    statTopSgpa.innerText = topSgpa.toFixed(2);
    
    // Draw CSS Bar Chart
    gradeChartList.innerHTML = "";
    const sortedGrades = ["O", "A+", "A", "B+", "B", "C", "P", "F", "Ab"];
    
    sortedGrades.forEach(grade => {
        const count = gradeCounts[grade] || 0;
        const percentage = totalSubjects > 0 ? (count / totalSubjects) * 100 : 0;
        
        const row = document.createElement("div");
        row.className = "chart-bar-item";
        row.innerHTML = `
            <span class="chart-bar-label">Grade ${grade}</span>
            <div class="chart-bar-track">
                <div class="chart-bar-fill" style="width: 0%"></div>
            </div>
            <span class="chart-bar-val">${count}</span>
        `;
        
        gradeChartList.appendChild(row);
        
        // Trigger width animation with timeout
        setTimeout(() => {
            const fill = row.querySelector(".chart-bar-fill");
            if (fill) fill.style.width = `${percentage}%`;
        }, 100);
    });
}

// 4. EVENT LISTENERS SETUP
function openAdminDrawer() {
    adminDrawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    updateAdminTable();
    updateAnalytics();
}

function closeAdminDrawer() {
    adminDrawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    editStudentIndex = -1; // Reset edit pointer
}

// Setup Form, Captcha & Navigation listeners
function setupEventListeners() {
    // Theme toggle Logic
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("bbdu-theme", nextTheme);
        
        // Change Icons
        if (nextTheme === "dark") {
            themeSunIcon.style.display = "block";
            themeMoonIcon.style.display = "none";
            showToast("Dark mode activated", "info");
        } else {
            themeSunIcon.style.display = "none";
            themeMoonIcon.style.display = "block";
            showToast("Light mode activated", "info");
        }
    });
    
    // Initialise Theme Icon state
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    if (currentTheme === "dark") {
        themeSunIcon.style.display = "block";
        themeMoonIcon.style.display = "none";
    } else {
        themeSunIcon.style.display = "none";
        themeMoonIcon.style.display = "block";
    }

    // Admin drawer toggles
    adminTriggerBtn.addEventListener("click", openAdminDrawer);
    adminCloseBtn.addEventListener("click", closeAdminDrawer);
    drawerBackdrop.addEventListener("click", closeAdminDrawer);
    
    // Tab switching
    tabBtnDb.addEventListener("click", () => switchTab("db"));
    tabBtnAdd.addEventListener("click", () => switchTab("add"));
    tabBtnStats.addEventListener("click", () => switchTab("stats"));
    
    // Add dynamic subjects
    adminAddSubjectRowBtn.addEventListener("click", () => addEmptySubjectRow());
    
    // Reset database confirmation
    resetDbBtn.addEventListener("click", () => {
        if (confirm("This will clear any student changes and restore default database records. Proceed?")) {
            localStorage.removeItem("bbdu_student_db");
            initDatabase();
            showToast("Database restored to factory settings.", "success");
        }
    });

    // Form inputs: Float label animations manually for loaded scripts
    const textInputs = document.querySelectorAll(".form-input");
    textInputs.forEach(input => {
        input.addEventListener("input", () => {
            if (input.value.trim() !== "") {
                input.setAttribute("value", input.value);
            } else {
                input.removeAttribute("value");
            }
        });
        // Check prefilled fields
        if (input.value.trim() !== "") {
            input.setAttribute("value", input.value);
        }
    });

    // CAPTCHA Refresh listener
    refreshCaptchaBtn.addEventListener("click", () => {
        generateCaptcha();
        showToast("Captcha refreshed", "info");
    });
    
    // Result Portal Submit Checking
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const roll = rollInput.value.trim();
        const name = nameInput.value.trim().toLowerCase();
        const mother = motherInput.value.trim().toLowerCase();
        const captchaEntered = captchaInput.value.trim();
        
        // 1. CAPTCHA Check
        if (captchaEntered.toLowerCase() !== currentCaptcha.toLowerCase()) {
            showToast("Invalid CAPTCHA code. Please check characters and retry.", "error");
            generateCaptcha();
            captchaInput.value = "";
            captchaInput.focus();
            return;
        }
        
        // 2. Roll Number validation format checks
        if (!/^\d{10}$/.test(roll)) {
            showToast("Roll Number must contain precisely 10 numerical digits.", "error");
            rollInput.focus();
            return;
        }
        
        // 3. Search database
        const student = studentDB.find(s => s.rollNo === roll);
        
        if (!student) {
            showToast(`Student Roll Number ${roll} not found. Use admin dashboard to add/verify profiles.`, "error");
            generateCaptcha();
            captchaInput.value = "";
            return;
        }
        
        // Compare Name and Mother's name case-insensitively
        const nameMatches = student.name.toLowerCase().trim() === name;
        const motherMatches = student.motherName.toLowerCase().trim() === mother;
        
        if (!nameMatches || !motherMatches) {
            showToast("Incorrect student details. Verify Student Name and Mother's Name match official registry records.", "error");
            generateCaptcha();
            captchaInput.value = "";
            return;
        }
        
        // Credentials matched successfully! Show Result Sheet
        showToast("Student record verified. Generating grade card...", "success");
        setTimeout(() => {
            displayMarksheet(student);
        }, 800);
    });

    // Marksheet Back Control
    backToSearchBtn.addEventListener("click", () => {
        resultDisplaySection.style.display = "none";
        searchSection.style.display = "flex";
        searchForm.reset();
        generateCaptcha();
        captchaInput.value = "";
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Marksheet Print PDF Controller
    printMarksheetBtn.addEventListener("click", () => {
        window.print();
    });

    // Admin save student submission (Create & Update)
    adminAddStudentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const roll = document.getElementById("admin-roll").value.trim();
        const enroll = document.getElementById("admin-enroll").value.trim();
        const name = document.getElementById("admin-name").value.trim();
        const father = document.getElementById("admin-father").value.trim();
        const mother = document.getElementById("admin-mother").value.trim();
        const school = document.getElementById("admin-school").value.trim();
        const course = document.getElementById("admin-course").value.trim();
        const sem = document.getElementById("admin-sem").value.trim();
        const session = document.getElementById("admin-session").value.trim();
        
        // Verify roll code format
        if (!/^\d{10}$/.test(roll)) {
            alert("Roll Number must be exactly 10 digits.");
            return;
        }
        
        // Gather subjects lists
        const subjects = [];
        const rows = adminSubjectRowsContainer.querySelectorAll(".subject-row-input");
        
        if (rows.length === 0) {
            alert("Please add at least one subject record.");
            return;
        }
        
        let subError = false;
        rows.forEach(row => {
            const code = row.querySelector(".sub-code").value.trim();
            const title = row.querySelector(".sub-title").value.trim();
            const credits = Number(row.querySelector(".sub-credits").value);
            const grade = row.querySelector(".sub-grade").value;
            
            if (!code || !title || isNaN(credits) || credits <= 0) {
                subError = true;
                return;
            }
            
            subjects.push({ code, title, credits, grade });
        });
        
        if (subError) {
            alert("Complete all subject details correctly (codes, titles, and credit numbers).");
            return;
        }
        
        // Check duplicate roll numbers if adding new student
        if (editStudentIndex === -1) {
            const exists = studentDB.some(s => s.rollNo === roll);
            if (exists) {
                alert(`A student record with Roll Number ${roll} already exists.`);
                return;
            }
        }
        
        // Calculate new CGPA (simulate cumulative balance)
        const dummyCgpa = (Math.random() * 2) + 7.5; // randomize slightly between 7.5 and 9.5
        
        const newStudent = {
            rollNo: roll,
            enrollNo: enroll,
            name,
            fatherName: father,
            motherName: mother,
            school,
            course,
            semester: sem,
            status: "REGULAR",
            sessionYear: session,
            cgpa: Number(dummyCgpa.toFixed(2)),
            subjects
        };
        
        if (editStudentIndex >= 0) {
            // Update
            studentDB[editStudentIndex] = newStudent;
            showToast("Student record updated successfully", "success");
        } else {
            // Create
            studentDB.push(newStudent);
            showToast("New student record created", "success");
        }
        
        saveDatabase();
        editStudentIndex = -1; // Reset
        switchTab("db");
    });
    
    // Cancel add/edit
    adminCancelAddBtn.addEventListener("click", () => {
        editStudentIndex = -1;
        switchTab("db");
    });

    // BBD Campus Showcase Tab Switching
    const showcaseTabs = document.querySelectorAll(".showcase-tab-btn");
    const showcaseFeaturedImg = document.getElementById("showcase-featured-img");
    const showcaseTitle = document.getElementById("showcase-title");
    const showcaseCaption = document.getElementById("showcase-caption");

    showcaseTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            showcaseTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const imgSrc = tab.getAttribute("data-img");
            const title = tab.getAttribute("data-title");
            const caption = tab.getAttribute("data-caption");
            
            if (showcaseFeaturedImg) {
                showcaseFeaturedImg.style.opacity = "0.3";
                setTimeout(() => {
                    showcaseFeaturedImg.src = imgSrc;
                    showcaseFeaturedImg.style.opacity = "1";
                }, 150);
            }
            if (showcaseTitle) showcaseTitle.innerText = title;
            if (showcaseCaption) showcaseCaption.innerText = caption;
        });
    });

    // Campus Gallery Lightbox Modal Setup
    const lightboxModal = document.getElementById("image-lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
    const lightboxBackdrop = document.querySelector(".lightbox-backdrop");
    const galleryCards = document.querySelectorAll(".gallery-card");

    function openLightbox(imgSrc, captionText) {
        if (lightboxModal && lightboxImg) {
            lightboxImg.src = imgSrc;
            if (lightboxCaption) lightboxCaption.innerText = captionText;
            lightboxModal.classList.add("open");
            lightboxModal.setAttribute("aria-hidden", "false");
        }
    }

    function closeLightbox() {
        if (lightboxModal) {
            lightboxModal.classList.remove("open");
            lightboxModal.setAttribute("aria-hidden", "true");
        }
    }

    galleryCards.forEach(card => {
        card.addEventListener("click", () => {
            const imgSrc = card.getAttribute("data-img");
            const caption = card.getAttribute("data-caption");
            openLightbox(imgSrc, caption);
        });
    });

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
    
    // Also allow clicking showcase image to open lightbox
    if (showcaseFeaturedImg) {
        showcaseFeaturedImg.style.cursor = "pointer";
        showcaseFeaturedImg.addEventListener("click", () => {
            openLightbox(showcaseFeaturedImg.src, showcaseCaption ? showcaseCaption.innerText : "BBD Lucknow Campus View");
        });
    }
}

// 5. APP INITIALIZATION RUNNER
function initApp() {
    initDatabase();
    generateCaptcha();
    setupEventListeners();
    // Default Tab states
    switchTab("db");
}

// Initialize on DOM load
window.addEventListener("DOMContentLoaded", initApp);
