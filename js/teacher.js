// دریافت اطلاعات کاربر وارد شده
const user = JSON.parse(localStorage.getItem("currentUser"));

// اگر کسی وارد نشده باشد، به صفحه ورود برگردد
if (!user) {
    window.location.href = "index.html";
}

// اگر کاربر معلم نباشد، اجازه ورود ندهد
if (user.role !== "teacher") {
    window.location.href = "index.html";
}

// نمایش نام معلم
document.getElementById("teacherName").innerHTML =
"👩‍🏫 " + user.name;

// دکمه خروج
document.getElementById("logout").addEventListener("click", function () {

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";

});