const mode=document.getElementById("mode");

mode.onclick=()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

mode.innerHTML='<i class="ri-sun-line"></i>';

}else{

mode.innerHTML='<i class="ri-moon-line"></i>';

}

}

const words=[
"Front-End Developer",
"HTML Developer",
"CSS Designer",
"JavaScript Programmer"
];

let i=0;
let j=0;
let current="";
let isDeleting=false;

function typing(){

current=words[i];

if(!isDeleting){

document.getElementById("typing").textContent=current.substring(0,j++);

if(j>current.length){
isDeleting=true;
setTimeout(typing,1000);
return;
}

}else{

document.getElementById("typing").textContent=current.substring(0,j--);

if(j==0){
isDeleting=false;
i=(i+1)%words.length;
}

}

setTimeout(typing,isDeleting?50:120);

}

typing();