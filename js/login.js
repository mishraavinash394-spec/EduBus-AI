// =======================================
// EduBus AI Login System
// =======================================

function loginUser() {

    // Get Values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;

    // Validation
    if (name === "") {
        alert("Please Enter Your Name");
        return;
    }

    if (email === "") {
        alert("Please Enter Your Email");
        return;
    }

    if (password === "") {
        alert("Please Enter Password");
        return;
    }

    if (role === "") {
        alert("Please Select Your Role");
        return;
    }

    // Save Data
    localStorage.setItem("username", name);
    localStorage.setItem("email", email);
    localStorage.setItem("role", role);

    // Redirect According to Role
    switch (role) {

        case "Student":
            window.location.href = "screens/student/home.html";
            break;

        case "Parent":
            window.location.href = "screens/parent/home.html";
            break;

        case "Teacher":
            window.location.href = "screens/teacher/home.html";
            break;

        case "Admin":
            window.location.href = "screens/admin/home.html";
            break;

        default:
            alert("Invalid Role Selected");
    }
}