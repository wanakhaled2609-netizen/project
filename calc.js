function loadPatientData(){

document.getElementById("patientName").value = localStorage.getItem("patientName") || "";
document.getElementById("age").value = localStorage.getItem("age") || "";
document.getElementById("weight").value = localStorage.getItem("weight") || "";
document.getElementById("height").value = localStorage.getItem("height") || "";

}

window.onload = function(){
loadPatientData();
}


/* الحساب الرئيسي */

function calculateAll(){

let weight = parseFloat(document.getElementById("weight").value);
let height = parseFloat(document.getElementById("height").value) / 100;
let factor = parseFloat(document.getElementById("energyFactor").value);
let proteinPerKg = parseFloat(document.getElementById("proteinRange").value);

if(!weight || !height) return;


/* BMI */

let bmi = weight / (height * height);
document.getElementById("bmi").value = bmi.toFixed(1);

let status = "";

if(bmi < 18.5) status = "نحافة";
else if(bmi < 25) status = "طبيعي";
else if(bmi < 30) status = "زيادة وزن";
else if(bmi < 35) status = "سمنة درجة أولى";
else if(bmi < 40) status = "سمنة درجة ثانية";
else status = "سمنة مفرطة";

document.getElementById("bmiStatus").innerText = status;


/* IBW */

let ibw = (height * height) * 25;
document.getElementById("ibw").value = ibw.toFixed(1) + " kg";


/* Adjusted BW */

let adjBW = (weight - ibw) * 0.4 + ibw;
document.getElementById("adjBw").value = adjBW.toFixed(1) + " kg";


/* اختيار الوزن المستخدم */

let usedWeight;

if(status === "طبيعي" || status === "نحافة"){
usedWeight = ibw;
}else{
usedWeight = adjBW;
}

document.getElementById("usedWeight").value = usedWeight.toFixed(1) + " kg";


/* الطاقة الكلية */

if(!factor) return;

let energy = usedWeight * factor;
document.getElementById("totalEnergy").value = energy.toFixed(0) + " kcal";


/* البروتين */

if(!proteinPerKg) return;

let proteinGrams = usedWeight * proteinPerKg;
document.getElementById("proteinGrams").value = proteinGrams.toFixed(1) + " g";

let proteinCalories = proteinGrams * 4;
document.getElementById("proteinCalories").value = proteinCalories.toFixed(1) + " kcal";


/* الدهون */

let fatCalories = energy * 0.25;
document.getElementById("fatCalories").value = fatCalories.toFixed(1) + " kcal";

let fatGrams = fatCalories / 9;
document.getElementById("fatGrams").value = fatGrams.toFixed(1) + " g";


/* الكربوهيدرات */

let carbCalories = energy - (proteinCalories + fatCalories);
document.getElementById("carbCalories").value = carbCalories.toFixed(1) + " kcal";

let carbGrams = carbCalories / 4;
document.getElementById("carbGrams").value = carbGrams.toFixed(1) + " g";


/* الجدول النهائي */

document.getElementById("totalEnergyCell").innerText = energy.toFixed(0);
document.getElementById("proteinCaloriesCell").innerText = proteinCalories.toFixed(0);
document.getElementById("proteinGramsCell").innerText = proteinGrams.toFixed(0);
document.getElementById("fatCaloriesCell").innerText = fatCalories.toFixed(0);
document.getElementById("fatGramsCell").innerText = fatGrams.toFixed(0);
document.getElementById("carbCaloriesCell").innerText = carbCalories.toFixed(0);
document.getElementById("carbGramsCell").innerText = carbGrams.toFixed(0);


/* حفظ القيم للصفحة الأخرى */

localStorage.setItem("energy", energy)
localStorage.setItem("carbCalories", carbCalories)
localStorage.setItem("proteinCalories", proteinCalories)
localStorage.setItem("fatCalories", fatCalories)

}


/* زر احسب */

function calculateBMI(){
calculateAll();
}


/* تحميل Word */

function downloadWord(){

let content = document.querySelector(".container").innerHTML;

let html = `
<html>
<head>
<meta charset="UTF-8">
</head>
<body>
${content}
</body>
</html>
`;

let url = 'data:application/vnd.ms-word,' + encodeURIComponent(html);

let link = document.createElement("a");

link.href = url;
link.download = "Nutrition_Report.doc";

link.click();

}