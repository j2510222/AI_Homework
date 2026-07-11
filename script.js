const MODEL_URL = "./my_model/";

let model;

// --------------------
// 모델 불러오기
// --------------------
async function loadModel() {
    model = await tmImage.load(
    MODEL_URL + "model.json",
    MODEL_URL + "metadata.json"
    
    );
}

loadModel();

// --------------------
// 파일 선택 개수 표시
// --------------------
const imageUpload = document.getElementById("imageUpload");

imageUpload.addEventListener("change", () => {

    document.getElementById("fileCount").innerHTML =
        `선택된 사진 : ${imageUpload.files.length}장`;

});

// --------------------
// 분석 버튼
// --------------------
document
.getElementById("predictBtn")
.addEventListener("click", predictAll);


// --------------------
// 전체 분석
// --------------------
async function predictAll(){

    const files = imageUpload.files;

    if(files.length==0){

        alert("사진을 선택해주세요.");

        return;

    }

    document.getElementById("loading").style.display="block";

    document.getElementById("homeworkList").innerHTML="";
    document.getElementById("notHomeworkList").innerHTML="";

    let homeworkCount=0;
    let notHomeworkCount=0;

    document.getElementById("totalCount").innerHTML=files.length;

    for(let i=0;i<files.length;i++){

        const img=document.createElement("img");

        img.src=URL.createObjectURL(files[i]);

        await new Promise(resolve=>{

            img.onload=resolve;

        });

        const prediction=await model.predict(img);

        let best=prediction[0];

        for(let p of prediction){

            if(p.probability>best.probability){

                best=p;

            }

        }

        const percent=(best.probability*100).toFixed(1);

        const card=document.createElement("div");

        card.className="result-card";

        const preview=URL.createObjectURL(files[i]);

        let bar=`
        <div class="progress">
            <div class="progress-bar"
                 style="width:${percent}%">
                 ${percent}%
            </div>
        </div>`;

        // --------------------
        // 숙제
        // --------------------
        if(best.className==="숙제"){

            homeworkCount++;

            card.innerHTML=`

            <img src="${preview}">

            <h3>${files[i].name}</h3>

            <p class="success">

            ✅ 숙제

            </p>

            ${bar}

            `;

            document
            .getElementById("homeworkList")
            .appendChild(card);

        }

        // --------------------
        // 숙제가 아님
        // --------------------
        else{

            notHomeworkCount++;

            card.innerHTML=`

            <img src="${preview}">

            <h3>${files[i].name}</h3>

            <p class="fail">

            ❌ 숙제가 아님

            </p>

            ${bar}

            `;

            document
            .getElementById("notHomeworkList")
            .appendChild(card);

        }

        // --------------------
        // 진행률
        // --------------------
        let progress=((i+1)/files.length)*100;

        document
        .getElementById("progressBar")
        .value=progress;

        document
        .getElementById("progressText")
        .innerHTML=`${i+1} / ${files.length}`;

    }

    document.getElementById("homeworkCount").innerHTML=homeworkCount;

    document.getElementById("notHomeworkCount").innerHTML=notHomeworkCount;

    document.getElementById("loading").style.display="none";

}