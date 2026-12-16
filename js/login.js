
// Lấy thông tin tài khoản
let account = JSON.parse(localStorage.getItem("account"))

if (account == null) {
    account = []
}

// Đăng nhập
function loginCheck(event) {
    event.preventDefault()

    let username = document.getElementById("username")
    let pwd = document.getElementById("pwd")

    if (!username.value || !pwd.value) {
        return alert("Chưa nhập đủ thông tin")
    }

    for (let index = 0; index < account.length; index++) {
        if (username.value == account[index].username) {
            if (pwd.value == account[index].pwd) {
                localStorage.setItem("loginCheck", account[index].username)
                return window.location.href = "../index.html"
            }
            else {
                return alert("Sai mật khẩu")
            }
        }
    }

    return alert("Tài khoản không tồn tại")
}

// Kiểm tra form có tồn tại không
let myForm = document.getElementById("myForm")

if (myForm) {
    myForm.addEventListener("submit", loginCheck)
}
