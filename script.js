document.getElementById("patientName").addEventListener("input",function(){

let name=this.value

document.getElementById("patientTitle").innerText="Patient Name : "+name

})

function calculateMidArm(){

let length=document.getElementById("armLength").value

document.getElementById("midArm").innerText=(length/2).toFixed(1)

}



function checkArm(){

let arm=parseFloat(document.getElementById("armCircumference").value)
let gender=document.getElementById("gender").value
let msg=document.getElementById("armMessage")

if(!arm || !gender) return

if(gender=="male"){

if(arm<22){

msg.innerHTML="⚠️ نحافة"
msg.className="message warning"

}

else if(arm<=28){

msg.innerHTML="طبيعي"
msg.className="message normal"

}

else{

msg.innerHTML="⚠️ سمنة"
msg.className="message warning"

}

}

if(gender=="female"){

if(arm<21){

msg.innerHTML="⚠️ نحافة"
msg.className="message warning"

}

else if(arm<=25){

msg.innerHTML="طبيعي"
msg.className="message normal"

}

else{

msg.innerHTML="⚠️ سمنة"
msg.className="message warning"

}

}

}



function checkWaist(){

let waist=parseFloat(document.getElementById("waist").value)
let gender=document.getElementById("gender").value
let msg=document.getElementById("waistMessage")

if(!waist || !gender) return

if(gender=="female"){

if(waist>88){

msg.innerHTML="⚠️ سمنة (أكبر من 88 سم)"
msg.className="message warning"

}else{

msg.innerHTML="طبيعي"
msg.className="message normal"

}

}

if(gender=="male"){

if(waist>102){

msg.innerHTML="⚠️ سمنة (أكبر من 102 سم)"
msg.className="message warning"

}else{

msg.innerHTML="طبيعي"
msg.className="message normal"

}

}

}



function updateActivity(){

let gender=document.getElementById("gender").value
let activity=document.getElementById("activity")

activity.innerHTML=""

if(gender=="male"){

activity.innerHTML=`

<option value="1.4">Very Light = 1.4</option>
<option value="1.6">Light = 1.6</option>
<option value="1.7">Moderate = 1.7</option>
<option value="2.1">Heavy = 2.1</option>
<option value="2.4">Vigorous = 2.4</option>

`

}

if(gender=="female"){

activity.innerHTML=`

<option value="1.3">Very Light = 1.3</option>
<option value="1.5">Light = 1.5</option>
<option value="1.6">Moderate = 1.6</option>
<option value="1.9">Heavy = 1.9</option>
<option value="2.2">Vigorous = 2.2</option>

`

}

}



function toggleDownloadMenu(){

let menu=document.getElementById("downloadMenu")

menu.style.display = menu.style.display==="block" ? "none" : "block"

}



function downloadWord(){

let name=document.getElementById("patientName").value

let content=document.querySelector(".container").innerHTML

let html=`
<html>
<head>
<meta charset="UTF-8">
</head>
<body>

<h2>Medical Nutrition Report</h2>
<h3>Patient Name : ${name}</h3>

${content}

</body>
</html>
`

let url='data:application/vnd.ms-word;charset=utf-8,'+encodeURIComponent(html)

let link=document.createElement("a")

link.href=url
link.download=name+"_Report.doc"

document.body.appendChild(link)

link.click()

document.body.removeChild(link)

}
 function savePatientData(){

localStorage.setItem("patientName", document.getElementById("patientName").value);

localStorage.setItem("age", document.getElementById("age").value);

localStorage.setItem("weight", document.getElementById("weight").value);

localStorage.setItem("height", document.getElementById("height").value);

localStorage.setItem("gender", document.getElementById("gender").value);
}
