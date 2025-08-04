let thamarai=document.getElementById('inp');
function display(num){
    thamarai.value+=num;
}
function cal(){
    try{
    thamarai.value=eval(thamarai.value);
}
catch(err){
    alert("olunga  num kudura aa punda")
}
}
function cl(){
    thamarai.value="";
}
function del(){
    thamarai.value=thamarai.value.slice(0,-1)
}
