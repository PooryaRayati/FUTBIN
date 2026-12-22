const p1 = document.querySelector(".p1")
const p2 = document.querySelector(".p2")

p1.textContent = localStorage.getItem("username")
if(localStorage.getItem("username") === "PooryaRayati" && localStorage.getItem("password") === "Poorya_2009"){
    p2.textContent = "Admin Developer"
}else{
    p2.textContent = "user person"
}
