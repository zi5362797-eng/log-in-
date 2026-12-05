// 1. Student Class
class Student {
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Setters
    set grade1(value) {
     if (String(value).trim() === "" || isNaN(value) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و100");
        }
        this.#grade1 = Number(value);
    }

    set grade2(value) {
        if (String(value).trim() === "" || isNaN(value) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و100");
        }
        this.#grade2 = Number(value);
    }

    set grade3(value) {
        if (String(value).trim() === "" || isNaN(value) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و100");
        }
        this.#grade3 = Number(value);
    }

    set attendance(value) {
        if (String(value).trim() === "" || isNaN(value) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
        }
        this.#attendance = Number(value);
    }

    // Getters
    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// 2. DOM Elements
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const studentsList = document.getElementById("studentsList");
const errorMessages = document.getElementById("errorMessages");
const mercyBtn = document.getElementById("mercyBtn");
const mercyReport = document.getElementById("mercyReport");
const totalStudentsCount = document.getElementById("totalStudentsCount");
const eligibleStudentsCount = document.getElementById("eligibleStudentsCount");
// 3. Students Array
const studentsArray = [];

// 4. Add Student
addStudentBtn.addEventListener("click", function () {
    try {
        errorMessages.classList.add("d-none");

        if (studentName.value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            studentName.value.trim(),
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsArray.push(student);
        mercyReport.innerHTML = `
    <p class="text-muted mb-0">لم يتم تحديث تقرير لجنة الرأفة بعد.</p>
`;

eligibleStudentsCount.textContent = "0";

displayStudents();

totalStudentsCount.textContent = studentsArray.length;

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorMessages.textContent = error.message;
        errorMessages.classList.remove("d-none");
    }
});

// 5. Display Students
function displayStudents() {
    studentsList.innerHTML = "";

    studentsArray.forEach(function (student, index) {
        studentsList.innerHTML += `
            <div class="border rounded p-3 mb-2">
                <h5>${student.name}</h5>
                <p>المادة الأولى: ${student.grade1}</p>
                <p>المادة الثانية: ${student.grade2}</p>
                <p>المادة الثالثة: ${student.grade3}</p>
                <p>الحضور: ${student.attendance}%</p>
                <p>المتوسط: ${student.average.toFixed(2)}</p>
            </div>
        `;
    });
}

// 6. Mercy Committee
mercyBtn.addEventListener("click", function () {
    const eligibleStudents = studentsArray.filter(function (student) {
        return student.average >= 40 && student.average <= 49;
    });
    eligibleStudentsCount.textContent = eligibleStudents.length;

    const studentsAfterMercy = eligibleStudents.map(function (student) {
        return {
            name: student.name,
            newAverage: student.average + 5
        };
    });

    const totalAverage = studentsAfterMercy.reduce(
        function (total, student) {
            return total + student.newAverage;
        },
        0
    );

    const generalAverage = studentsAfterMercy.length > 0
        ? totalAverage / studentsAfterMercy.length
        : 0;

    const names = studentsAfterMercy.length > 0
        ? studentsAfterMercy.map(student => student.name).join("، ")
        : "لا يوجد طلاب مستحقون";

    mercyReport.innerHTML = `
    <h5 class="fw-bold mb-3">النتيجة النهائية للجنة الرأفة</h5>

    <p>عدد الطلاب المستحقين:
        <strong>${eligibleStudents.length}</strong>
    </p>

    <p>أسماء الطلاب:
        <strong>${names}</strong>
    </p>

    <p>المتوسط العام بعد الرأفة:
        <strong>${generalAverage.toFixed(2)}</strong>
    </p>
`;
});
