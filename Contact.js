let SubmitBtn = document.getElementById("Submit")
let Firstname = document.getElementById("FirstName")
let LastName = document.getElementById("LastName")
let Ask = document.getElementById("Ask")
function RandomNum(min,max)
{
  let RanNum = Math.round(Math.random() * (max - min)) + min 
  return RanNum
}


function ShowThankyou()
{
  
    let Thanks = document.createElement("p")
    Thanks.textContent = "Thank you for the message"
    let Num = RandomNum(1,50)
    console.log(Num)
    if (Num == 1)
    {
        Thanks.textContent = "You're talking to a brick wall"
    }
    
    document.body.appendChild(Thanks)
    SubmitBtn.remove()
 
}

SubmitBtn.addEventListener("click",ShowThankyou)