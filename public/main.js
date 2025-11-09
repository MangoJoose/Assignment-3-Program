async function getAllStudents() {
    try {
        const res = await fetch("/api/getStudents");
        const data = await res.json();
        document.getElementById("studentList").textContent = "Student list" + JSON.stringify(data, null, 2);
    } catch (err) {
        alert("Error: ", err.message);
    }
}

async function addStudent(event) {
    event.preventDefault();
    addForm = document.getElementById("addStudentForm");
    const formData = new FormData(addForm);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    try {
        fetch("api/addStudent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
    } catch (err) {
        alert("Error: ", err.message);
    }
}

async function updateEmail(event) {
    event.preventDefault();
    updateForm = document.getElementById("updateEmailForm");
    const formData = new FormData(updateForm);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    try {
        fetch("api/updateEmail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
    } catch (err) {
        alert("Error: ", err.message);
    }
}

async function deleteStudent(event) {
    event.preventDefault();
    deleteForm = document.getElementById("deleteStudentForm");
    const formData = new FormData(deleteForm);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    try {
        fetch("api/deleteStudent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
    } catch (err) {
        alert("Error: ", err.message);
    }
}

document.getElementById("getAllStudentsButton").addEventListener("click", getAllStudents);
document.getElementById("addStudentForm").addEventListener("submit", addStudent);
document.getElementById("updateEmailForm").addEventListener("submit", updateEmail);
document.getElementById("deleteStudentForm").addEventListener("submit", deleteStudent);