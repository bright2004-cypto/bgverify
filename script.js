let display=document.getElementById("display")

//This enable the user to enter digits on the display panel
    function digit(value){
      if(display.value === "0"){
        display.value = value;
      } else {
        display.value += value;
      }
    }



//this enable the user to correct mistakes or clear the display when done
       function clearDisplay(){
      display.value = "0";
    }

//this enable the to use toggleSign
    function toggleSign(){
      if(display.value !== "0"){
        display.value = String(parseFloat(display.value) * -1);
      }
    }   

   

    function calculate(){

  try{

    let expression = display.value;

    // Convert percentage to division by 100
    expression = expression.replace(/%/, "/100");

    display.value = eval(expression);

  } catch {

    display.value = "Error";

  }

}

  function cancel() {

    display.value = display.value.slice(0, -1);
}
