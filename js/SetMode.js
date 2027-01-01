const P1 = document.querySelector("#P1")
const P1_inp = document.querySelector("#P1_inp")
const P2 = document.querySelector("#P2")
const P2_inp = document.querySelector("#P2_inp")
const P3 = document.querySelector("#P3")
const P3_inp = document.querySelector("#P3_inp")
const P4 = document.querySelector("#P4")
const P4_inp = document.querySelector("#P4_inp")
const btnSubmit = document.querySelector(".btn-submit")

let i1 = 1
let i2 = 1
let i3 = 1
let i4 = 1
let num = 0


btnSubmit.addEventListener("click",(e)=>{
    e.preventDefault()
    if(P1_inp.value != 0 & P2_inp.value != 0 & num == 2){
        localStorage.setItem("player1",P1_inp.value)
        localStorage.setItem("player2",P2_inp.value)
        localStorage.setItem("player_num",num)
        localStorage.setItem("game_mode","Random")
        window.location.href = "../pages/Random.html"
    }else if(P1_inp.value != 0 & P2_inp.value != 0 & P3_inp.value != 0 & num == 3){
        localStorage.setItem("player1",P1_inp.value)
        localStorage.setItem("player2",P2_inp.value)
        localStorage.setItem("player3",P3_inp.value)
        localStorage.setItem("player_num",num)
        localStorage.setItem("game_mode","Random")
        window.location.href = "../pages/Random.html"
    }else if(P1_inp.value != 0 & P2_inp.value != 0 & P3_inp.value != 0 & P4_inp.value != 0 & num == 3){
        localStorage.setItem("player1",P1_inp.value)
        localStorage.setItem("player2",P2_inp.value)
        localStorage.setItem("player3",P3_inp.value)
        localStorage.setItem("player4",P4_inp.value)
        localStorage.setItem("player_num",num)
        localStorage.setItem("game_mode","Random")
        window.location.href = "../pages/Random.html"
    }
})

P1.addEventListener("click",()=>{
    if(i1==1){
        P1_inp.style.display = "flex"
        i1=0
        num++
    }
    else{
        P1_inp.style.display = "none"
        i1++
        num--
    }
})




P2.addEventListener("click",()=>{
    if(i2==1){
        P2_inp.style.display = "flex"
        i2=0
        num++
    }
    else{
        P2_inp.style.display = "none"
        i2++
        num--
    }
})

P3.addEventListener("click",()=>{
    if(i3==1){
        P3_inp.style.display = "flex"
        i3=0
        num++
    }
    else{
        P3_inp.style.display = "none"
        i3++
        num--
    }
})

P4.addEventListener("click",()=>{
    if(i4==1){
        P4_inp.style.display = "flex"
        i4=0
        num++
    }
    else{
        P4_inp.style.display = "none"
        i4++
        num--
    }
})

P1.click()
P2.click()

