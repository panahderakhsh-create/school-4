// کاربران آزمایشی

const users = [

    {
        username: "teacher",
        password: "1234",
        role: "teacher",
        name: "خانم درخش"
    },

    {
        username: "zahra",
        password: "1111",
        role: "student",
        name: "زهرا احمدی"
    },

    {
        username: "maryam",
        password: "2222",
        role: "student",
        name: "مریم محمدی"
    }

];

const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    const role = document.getElementById("role").value;

    const message = document.getElementById("message");

    const user = users.find(item =>
        item.username === username &&
        item.password === password &&
        item.role === role
    );

    if(user){

        localStorage.setItem("currentUser", JSON.stringify(user));

        if(role==="teacher"){

            window.location.href="teacher.html";

        }else{

            window.location.href="student.html";

        }

    }else{

        message.style.color="#FFD54F";

        message.innerHTML="❌ نام کاربری یا رمز عبور اشتباه است.";

    }

});