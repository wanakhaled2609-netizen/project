/* تحميل القيم الأساسية من صفحة الاحتياجات */

function loadBaseValues(){

let energy = parseFloat(localStorage.getItem("energy")) || 0
let carbs = parseFloat(localStorage.getItem("carbCalories")) || 0
let protein = parseFloat(localStorage.getItem("proteinCalories")) || 0
let fat = parseFloat(localStorage.getItem("fatCalories")) || 0

document.getElementById("baseEnergy").innerText = energy
document.getElementById("baseCarbs").innerText = carbs
document.getElementById("baseProtein").innerText = protein
document.getElementById("baseFat").innerText = fat

}



/* توزيع المغذيات على الوجبات */

function distribute(){

let energy = parseFloat(localStorage.getItem("energy")) || 0
let carbs = parseFloat(localStorage.getItem("carbCalories")) || 0
let protein = parseFloat(localStorage.getItem("proteinCalories")) || 0
let fat = parseFloat(localStorage.getItem("fatCalories")) || 0

let percents = document.querySelectorAll(".percent")

let total = 0   // مجموع النسب

percents.forEach((p,i)=>{

let percent = parseFloat(p.value) || 0

total += percent   // جمع النسب

let ratio = percent/100

let energyValue = energy * ratio
let carbValue = carbs * ratio
let proteinValue = protein * ratio
let fatValue = fat * ratio

document.getElementById("energy"+(i+1)).innerText = energyValue ? energyValue.toFixed(1) : ""
document.getElementById("carb"+(i+1)).innerText = carbValue ? carbValue.toFixed(1) : ""
document.getElementById("protein"+(i+1)).innerText = proteinValue ? proteinValue.toFixed(1) : ""
document.getElementById("fat"+(i+1)).innerText = fatValue ? fatValue.toFixed(1) : ""

})

checkPercent(total)   // استدعاء دالة التحقق

}


/* التحقق من مجموع النسب */

function checkPercent(total){

let box = document.getElementById("percentWarning")

if(!box) return

if(total > 100){

box.innerText = "⚠ مجموع النسب أكبر من 100%"
box.style.color = "red"

}
else if(total < 100){

box.innerText = "⚠ مجموع النسب أقل من 100%"
box.style.color = "orange"

}
else{

box.innerText = "✔ مجموع النسب صحيح (100%)"
box.style.color = "green"

}

}



/* إعادة الحساب عند تغيير النسب */

document.querySelectorAll(".percent").forEach(select => {

select.addEventListener("change", distribute)

})



/* تحميل الجدول Word */

function downloadWord(){

let content = document.querySelector(".container").innerHTML

let html = `
<html>
<head>
<meta charset="UTF-8">
</head>
<body>
<h2>جدول توزيع الوجبات</h2>
${content}
</body>
</html>
`

let url = 'data:application/vnd.ms-word,' + encodeURIComponent(html)

let link = document.createElement("a")

link.href = url
link.download = "meal_plan.doc"

link.click()

}



/* تشغيل الكود عند فتح الصفحة */

window.onload = function(){

loadBaseValues()
distribute()

}