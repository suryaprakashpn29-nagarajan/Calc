
function Append(n) {
    document.getElementById("display").value+=n;

}
function result()
{
   const display=document.getElementById("display");
   try
   {
    display.value=eval(display.value);
   }
   catch(e)
   {
    display.value="error";
   }
}
function clearDisplay()
{
    document.getElementById("display").value="";
}
