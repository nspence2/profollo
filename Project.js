let SiteBtn1 = document.getElementById("Site1")
let SiteBtn2 = document.getElementById("Site2")
let SiteBtn3 = document.getElementById("Site3")
let SiteBtn4 = document.getElementById("Site4")
let SubmitBtn = document.getElementById("Submit")
let MeImage = document.getElementById("Me")
let RandomnessPos = document.getElementById("Randomness")

function RandomNum(min,max)
{
  let RanNum = Math.round(Math.random() * (max - min)) + min 
  return RanNum
}


function SetBack()
{
    Desc = document.getElementById("Desc")
    Desc.remove()
}

MeImage.addEventListener("load",function()
{
    let Num = RandomNum(1,75)
    if (Num == 1)
    {
        MeImage.src = "images/Kc.png"
    }
}
)

SiteBtn1.addEventListener("click",function(){ 
    SetBack()
    window.location.href = "http://127.0.0.1:5500/Javascript/Unit4/u04-l03-monster-mood-machine-nspence2/"
})

SiteBtn2.addEventListener("click",function(){
    SetBack()
    window.location.href = "http://127.0.0.1:5500/Javascript/Unit4/u04-l04-alien-pet-simulator-nspence2/"
})

SiteBtn3.addEventListener("click",function(){
    SetBack()
    window.location.href = "http://127.0.0.1:5500/Javascript/Unit3/u03-l05-array-methods-and-loops-nspence2/"
})

SiteBtn4.addEventListener("click",function(){
    SetBack()
    window.location.href = "http://127.0.0.1:5500/Javascript/Unit1/u01-l01-madlibs-nspence2/student-work/"
})

SiteBtn1.addEventListener("load",function()
{
    
})
SiteBtn1.addEventListener("mouseenter",function(){
    let DescriptionPos = document.getElementById("Descriptions")
    let Description = document.createElement("p")
    Description.id = "Desc"
    Description.textContent = "This website was made as a school project to get the hang of using dom events"
    DescriptionPos.appendChild(Description)
    console.log(DescriptionPos)
})

SiteBtn2.addEventListener("mouseenter",function(){
    let DescriptionPos = document.getElementById("Descriptions")
    
    let Description = document.createElement("p")
    Description.id = "Desc"
    Description.textContent = "This ones much of the same as the last one"
    DescriptionPos.appendChild(Description)
    console.log(DescriptionPos)
})

SiteBtn3.addEventListener("mouseenter",function(){
    let DescriptionPos = document.getElementById("Descriptions")
    
    let Description = document.createElement("p")
    Description.id = "Desc"
    Description.textContent = "I forgot what this one was  and I don't feel like finding out"
    DescriptionPos.appendChild(Description)
    console.log(DescriptionPos)
})

SiteBtn4.addEventListener("mouseenter",function(){
    let DescriptionPos = document.getElementById("Descriptions")
    
    let Description = document.createElement("p")
    Description.id = "Desc"
    Description.textContent = "This is the first website I made with javascript it's very empty"
    DescriptionPos.appendChild(Description)
    console.log(DescriptionPos)
})


SiteBtn1.addEventListener("mouseleave",SetBack)

SiteBtn2.addEventListener("mouseleave",SetBack)

SiteBtn3.addEventListener("mouseleave",SetBack)

SiteBtn4.addEventListener("mouseleave",SetBack)

