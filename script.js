const URL = "./my_model/";

let model;

const preview = document.getElementById("preview");

const labelContainer = document.getElementById("label-container");

document.getElementById("imageUpload").addEventListener("change",(e)=>{

preview.src = window.URL.createObjectURL(e.target.files[0]);

preview.style.display="block";

});

async function init(){

model = await tmImage.load(
URL+"model.json",
URL+"metadata.json"
);

}

init();

document.getElementById("predictBtn").addEventListener("click",predict);

async function predict(){

if(!preview.src){

alert("사진을 먼저 선택하세요.");

return;

}

const prediction = await model.predict(preview);

prediction.sort((a,b)=>b.probability-a.probability);

const best = prediction[0];

if(best.className.includes("숙제") || best.className.includes("Homework")){

document.getElementById("result").innerHTML="✅ 숙제입니다.";

}
else{

document.getElementById("result").innerHTML="❌ 숙제가 아닙니다.";

}

labelContainer.innerHTML="";

prediction.forEach(p=>{

const div=document.createElement("div");

div.className="progress";

div.innerHTML=`
<b>${p.className}</b><br>
<div style="background:#ddd;border-radius:8px;">
<div class="bar" style="width:${(p.probability*100).toFixed(1)}%"></div>
</div>
${(p.probability*100).toFixed(1)}%
`;

labelContainer.appendChild(div);

});

}