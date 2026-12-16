
// Đăng ký
function registerCheck(event) {
    event.preventDefault()

    let username = document.getElementById("username")
    let name = document.getElementById("inputName")
    let pwd = document.getElementById("pwd")
    let cfpwd = document.getElementById("cfpwd")

    // Kiểm tra thông tin
    if (!username.value || !pwd.value || !name.value || !cfpwd.value) {
        return alert("Chưa nhập đủ thông tin")
    }

    // Kiểm tra mật khẩu
    if (pwd.value != cfpwd.value) {
        return alert("Mật khẩu chưa trùng khớp")
    }

    // Lấy thông tin tài khoản
    let account = JSON.parse(localStorage.getItem("account"))

    if (account == null) {
        account = []
    }

    // Kiểm tra tài khoản tồn tại
    for (let index = 0; index < account.length; index++) {
        if (username.value == account[index].username) {
            return alert("Account đã tồn tại")
        }
    }

    // Lưu tài khoản
    account.push({
        "username": username.value,
        "pwd": pwd.value,
        "name": name.value
    })

    localStorage.setItem("account", JSON.stringify(account))

    window.location.href = "./login.html"
}

// Kiểm tra form có tồn tại không
let registerForm = document.getElementById("registerForm")

if (registerForm) {
    registerForm.addEventListener("submit", registerCheck)
}
