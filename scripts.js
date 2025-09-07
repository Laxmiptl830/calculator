const vlaue =document.getElementById("display");
function press(val) {
    vlaue.value += val;
    }
function deleteRec(){
  vlaue.value=vlaue.value.slice(0, -1);
}
function clearScr(){
    vlaue.value="";
}
function calculate(){
   vlaue.value= eval(vlaue.value);
}
