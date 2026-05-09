const button=document.getElementById("button");
const input=document.getElementById("input");
const results=document.getElementById("result");
const api_url="https://cbu.uz/uz/arkhiv-kursov-valyut/json/";


button.addEventListener('click',()=>{
  const valyuta=input.value.toUpperCase(); //EUR
  
  if (valyuta===""){
    results.innerHTML="iltimos valyutani yozing..."
  }

   fetch(api_url)
    .then(response=>response.json())
    .then(data => {
      const topilgan_valyuta=data.find(v=>v.Ccy===valyuta)
      results.innerHTML=`
        <h3 class="h3">Sana : ${topilgan_valyuta.Date}</h3>
        <span class="span">1 ${topilgan_valyuta.CcyNm_UZ} ~ ${topilgan_valyuta.Rate} so'm</span><br><br><h4 class="h4" id="h4">${topilgan_valyuta.Diff}</h4>      `
    })

})


const btn=document.getElementById("btn")
const sidebar=document.getElementById("mySidebar")

btn.addEventListener("click",()=>{
  sidebar.classList.toggle("active")
})


const diff=document.getElementById("h4")
function rost(){
  if(api_url.Diff<0){
    diff.classList.add("pass")
  }else{
    diff.classLista.add("baland")
  }
}
