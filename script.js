const num = document.querySelectorAll(".num") //沒有加小數點會抓成HTML標籤
const screen = document.querySelector(".screen")
const operatorBtn = document.querySelectorAll(".operator-calc")
const sqrt = document.getElementById("sqrt")
const double = document.getElementById("double")
const ac = document.getElementById("AC")
const equals = document.getElementById("equals")
const theme = document.getElementById("theme-chooser")
const themeDialog = document.getElementById("theme-dialog")
const closeBtn = document.getElementById("close-chooser")
const themeBtn = document.querySelectorAll(".theme-btn")

let nowInput = ""
let previousInput = ""
let operator = null

let result = 0
let Status = false

themeBtn.forEach((n) => {
    n.addEventListener("click", () => {
        const themeValue = n.value
        document.documentElement.setAttribute("data-theme", themeValue)
    })
})

num.forEach((n) => {
    n.addEventListener('click', () => {
        if (Status === true) {
            nowInput = ""
            Status = false
        }
        const val = n.value
        if (val === "." && nowInput.includes(".")) {
            return
        };
        if (nowInput === "" && val === ".") {
            nowInput = "0."
            screen.innerText = nowInput
            return
        }
        nowInput += val
        screen.innerText = nowInput
    });
});



ac.addEventListener('click', () => {
    nowInput = ""
    previousInput = ""
    operator = null
    screen.innerText = "result"
});

sqrt.addEventListener('click', () => {
    if (nowInput === "") {
        nowInput = ""
        return
    };
    let val = parseFloat(nowInput)
    if (isNaN(val) || val < 0) {
        result = "error"
        screen.innerText = result
        return
    } else {
        result = Math.sqrt(val)
        nowInput = result.toString()
        if (Number.isInteger(result)) {//再判斷是否為整數
            screen.innerText = result
        } else {
            screen.innerText = result.toFixed(2)
        }
        Status = true
    }
});

double.addEventListener('click', () => {
    if (nowInput === "") {
        return
    }
    let val = parseFloat(nowInput)
    result = val ** 2
    nowInput = result.toString()
    if (Number.isInteger(result)) {//再判斷是否為整數
        screen.innerText = result
    } else {
        screen.innerText = result.toFixed(2)
    }
    Status = true
});

//如果變數沒有加上const / let 會變成全域變數

operatorBtn.forEach((n) => {
    n.addEventListener('click', () => {
        chooseOperator(n.value)
    })
});

function chooseOperator(cop) {
    if (nowInput === "") {
        return
    } else {
        Status = false
        previousInput = nowInput
        nowInput = ""
        operator = cop
    }
};



equals.addEventListener("click", () => {
    let prev = parseFloat(previousInput)
    let curr = parseFloat(nowInput)
    if (previousInput === "" || nowInput === "" || operator === null) {
        result = "error"
    } else if (operator === "+") {
        result = prev + curr
    } else if (operator === "/") {
        if (curr === 0) {
            result = "error"
        } else {
            result = prev / curr
        }
    } else if (operator === "-") {
        result = prev - curr
    } else if (operator === "*") {
        result = prev * curr
    } else {
        result = "error"
    };
    nowInput = result.toString()
    previousInput = ""
    operator = null
    if (typeof result === "number") { //先判斷是否為數字
        if (Number.isInteger(result)) {//再判斷是否為整數
            screen.innerText = result
        } else {
            screen.innerText = result.toFixed(1)
        }
    } else {
        screen.innerText = result
    }
    Status = true
});  //return  是直接終止運行！！

//dialog Area

theme.addEventListener("click", () => {
    openDialog()
})

closeBtn.addEventListener("click", () => {
    closeDialog()
})

const openDialog = () => {
    themeDialog.showModal()
}

const closeDialog = () => {
    themeDialog.close()
}

console.log(operatorBtn)