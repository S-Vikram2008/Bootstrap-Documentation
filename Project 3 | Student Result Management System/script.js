let name=document.getElementById('name');
let email=document.getElementById('email');
let reg=document.getElementById('reg');
let dob=document.getElementById('dob');
let adm=document.getElementById('adm');
let code=document.getElementById('code');
let spin=document.getElementById('spin');
let alertbox=document.getElementById('alertbox');


let totalbar=document.getElementById('totalbar');
let avgbar=document.getElementById('avgbar');  
let gradebar=document.getElementById('gradebar');
let graduationbar=document.getElementById('graduationbar');


let submit=document.getElementById('submit');

let tablemark1=document.getElementById('usrmark1');
let tablemark2=document.getElementById('usrmark2');
let tablemark3=document.getElementById('usrmark3');
let tableattendance=document.getElementById('usrattendance');
let tabletotal=document.getElementById('usrtotal');
let tableavg=document.getElementById('usravg');
let tablegrade=document.getElementById('usrgrade');
let tablegraduation=document.getElementById('usrgraduation');

let tablecontainer=document.getElementById('result');




submit.addEventListener("click",function(){

let flag=true;

if (name.value==''){
name.classList.add('border-danger');
flag=false;
}
else{
name.classList.remove('border-danger');
}

if (!email.checkValidity() ||email.value==''){
email.classList.add('border-danger');
flag=false;
}
else{
email.classList.remove('border-danger');
}

if (reg.value=='' || reg.value.length!=8){
reg.classList.add('border-danger');
flag=false;
}
else{
reg.classList.remove('border-danger');
}

if (dob.value==''){
dob.classList.add('border-danger');
flag=false;
}
else{
dob.classList.remove('border-danger');
}

if (adm.value=='' || adm.value.length!=6){
adm.classList.add('border-danger');
flag=false;
}
else{
adm.classList.remove('border-danger');
}

if (code.value=='' || !Number(code.value)){
code.classList.add('border-danger');
flag=false;
}
else{
code.classList.remove('border-danger');
}

if (flag){
spin.removeAttribute('hidden');
alertbox.removeAttribute('hidden');
submit.classList.add('disabled');

let timer=setInterval(function(){
    spin.setAttribute('hidden',true);
    alertbox.setAttribute('hidden',true);
    submit.classList.remove('disabled');
    tablecontainer.removeAttribute('hidden');
    clearInterval(timer);
},1000);  

let total=Number(tablemark1.textContent)+Number(tablemark2.textContent)+Number(tablemark3.textContent);
let avg=total/3;
let grade;
let sem;

if (avg>=90){
    grade='A';
}
else if (avg>=75 && avg<90){
    grade='B';
}
else if (avg>=50 && avg<75){
    grade='C';
}

else{
    grade='D';
}

if (Number(tablemark1.textContent)>=50 && Number(tablemark2.textContent)>=50 && Number(tablemark3.textContent)>=50){
    sem="Pass";
}
else{
    sem="Fail";
}

tabletotal.textContent=total;
tableavg.textContent=avg.toFixed(2);

if (sem=="Pass"){
    tablegraduation.classList.add('bg-success');
    tablegraduation.classList.add('text-white');
}
else{
    tablegraduation.classList.add('bg-danger');
    tablegraduation.classList.add('text-white');
}
tablegrade.textContent=grade;
tablegraduation.textContent=sem;
totalbar.classList.add('bg-info');
totalbar.textContent=total;
totalbar.style.width=(total/300*100) + '%';
avgbar.classList.add('bg-primary');
avgbar.textContent=avg.toFixed(2);
avgbar.style.width=avg + '%';
gradebar.classList.add('bg-secondary');
gradebar.style.width=100 + '%';
gradebar.textContent=grade;
graduationbar.classList.add('bg-success');
graduationbar.style.width=100 + '%';
graduationbar.textContent=sem;

}

})
