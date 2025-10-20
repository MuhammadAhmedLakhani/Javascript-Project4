var count = 0;
var car = document.getElementById("car")
function increment() {

    count += 20
    car.style.left = count + "px"

}

var id;
function move() {
    console.log("move function")
    id = setInterval(increment, 100)
    console.log(id)

}



function stop(){
    console.log("stop function",id)
    clearInterval(id)
   
}


