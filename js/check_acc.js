let loginCheck=localStorage.getItem("loginCheck")
if (loginCheck==null) {
    console.log("Chưa đăng nhập")
} else {
    console.log("Đã đăng nhập")
    document.getElementById("login").classList.add("d-none")
    document.getElementById("logout").classList.remove("d-none")
}


// Nút đăng xuất
document.getElementById("logout").addEventListener("click",function() {
    localStorage.removeItem("loginCheck")
    location.reload()
})