

function about(){
    document.getElementById("contact").style.display = "none"
    document.getElementById("task").style.display = "none"
    document.getElementById("aboutdisp").style.display = "block"

    document.getElementById("aboutdisp").innerHTML =`
    <p class ="txtabout" >My name is Saka Idris Ajayi, I'm an AI Developer.</p>
    <button onclick="back()" >Back</button>
    `

    
}


function contact(){
    document.getElementById("about").style.display = "none"
    document.getElementById("task").style.display = "none"
    document.getElementById("contactdisp").style.display = "block"
    
    document.getElementById("contactdisp").innerHTML =`
    <p class ="txtabout" >My Contact:
    Phone Number: 08133274250
    Email: indexprolific@gmail.com
    </p>
    <button onclick="back()" >Back</button>
    `
}

function task(){
    document.getElementById("about").style.display = "none"
    document.getElementById("contact").style.display = "none"
    document.getElementById("taskdisp").style.display = "block"
    
    document.getElementById("taskdisp").innerHTML =`
    <p class ="txtabout" >1. HTML <br>
    2. CSS <br>
    3. Python <br>
    4. JavaScript <br>
    
    </p>
    <button class="backme" onclick="back()" >Back</button>
    `


}

function back(){
    document.getElementById("about").style.display = "block"
    document.getElementById("contact").style.display = "block"
    document.getElementById("task").style.display = "block"
    document.getElementById("aboutdisp").style.display = "none"
    document.getElementById("contactdisp").style.display = "none"
     document.getElementById("taskdisp").style.display = "none"

}