const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

let state = 0;

function resetLights(){

    red.setAttribute("fill","#440000");
    yellow.setAttribute("fill","#444400");
    green.setAttribute("fill","#004400");

}

function trafficLight(){

    resetLights();

    if(state === 0){

        red.setAttribute("fill","red");

    }

    else if(state === 1){

        yellow.setAttribute("fill","yellow");

    }

    else{

        green.setAttribute("fill","lime");

    }

    state++;

    if(state > 2){

        state = 0;

    }

}

trafficLight();

setInterval(trafficLight,2000);
