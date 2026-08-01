function goToLogin() {
    window.location.href = "login.html";
}function login(){

const role=document.getElementById("role").value;

if(role==="Student"){

window.location.href="screens/student/home.html";

}

else if(role==="Parent"){

window.location.href="screens/parent/dashboard.html";

}

else if(role==="Teacher"){

window.location.href="screens/teacher/dashboard.html";

}

else{

window.location.href="screens/admin/dashboard.html";

}

}function login(){

let role=document.getElementById("role").value;

if(role==="Student"){

window.location.href="screens/student/home.html";

}

else if(role==="Parent"){

window.location.href="screens/parent/dashboard.html";

}

else if(role==="Teacher"){

window.location.href="screens/teacher/dashboard.html";

}

else{

window.location.href="screens/admin/dashboard.html";

}

}