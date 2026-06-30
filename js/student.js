// دریافت اطلاعات کاربر وارد شده
const user = JSON.parse(localStorage.getItem("currentUser"));

// اگر هیچ کاربری وارد نشده باشد
if (!user) {
    window.location.href = "index.html";
}

// فقط دانش‌آموز اجازه ورود دارد
if (user.role !== "student") {
    window.location.href = "index.html";
}

// نمایش نام دانش‌آموز
document.getElementById("studentName").textContent =
"👤 " + user.name;

document.getElementById("studentTitle").textContent =
user.name;

// خروج از حساب
document.getElementById("logout").addEventListener("click", () => {

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";

});