# Ex.06 Design of a Standard Calculator
## Date:02/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
html program
<html>
    <head>
        <title>
            CALCULATOR
        </title>
        <link rel="stylesheet" href="calc.css">
        <script src="calcscript.js"></script>
    </head>
    <body>
        <div class="container">
         <input type="text" class="display" id="display">
            <div class="parent">
                <div class="child-1">
                    <button onclick="Append('1')">1</button>
                    <button onclick="Append('2')">2</button>
                    <button onclick="Append('3')">3</button>
                    <button onclick="Append('+')">+</button>
                </div>
                <div class="child-2">
                    <button onclick="Append('4')">4</button>
                    <button onclick="Append('5')">5</button>
                    <button onclick="Append('6')">6</button>
                    <button onclick="Append('-')">-</button>
                </div>
                <div class="child-3">
                    <button onclick="Append('7')">7</button>
                    <button onclick="Append('8')">8</button>
                    <button onclick="Append('9')">9</button>
                    <button onclick="Append('*')">*</button>
                </div>
                <div class="child-4">
                    <button onclick="Append('0')">0</button>
                    <button onclick="result()">=</button>
                    <button onclick="clearDisplay()">AC</button>
                    <button onclick="Append('/')">/</button>
                </div>
           

            </div>
        </div>
    </body>
    <footer style="text-align:center">
        SURYAPRAKASH PN (26010234) &copy;
    </footer>

</html>
css program

.body
{
    display: flex;
    justify-content: left;
    align-items: rightr;
    background-color: aqua;
    margin:0;
}
.container
{
    width: 300px;
    border-radius: 10px;
    background-color:olive;
    padding: 20px;
    box-shadow: 4px 4px 10px rgb(136, 94, 174);
}
.display
{
    height: 60px;
    font-size:24px;
    text-align: right;
    padding: 5px;
    background-color: darkslategrey;
    border-radius: 5px;
    margin-bottom: 10px;
    overflow: auto;
}
.parent
{

    display: flex;
    flex-direction: column;
    grid-template-columns: repeat(4,3fr);
    gap:5px;
}
.child-1, .child-2, .child-3 , .child-4
{
    display: flex;
    flex-direction: row;
    gap: 10px;
}

button
{
    height: 80px;
    width:70px;
    font-size: 25px;
    border-radius: 5px;
    cursor:pointer;
    background-color: blueviolet;
}
footer
{    
    position:fixed;
    bottom:0;
    left:0;
    background-color:limegreen;
    width:100%
}
  
javascript program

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


```


## OUTPUT:
![alt text](<Screenshot (34).png>)
![alt text](<Screenshot (35)-1.png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
