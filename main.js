const redLight = document.getElementById('redLight');
const yellowLight = document.getElementById('yellowLight');
const greenLight = document.getElementById('greenLight');
const startBtn = document.querySelector("#start-btn")
const endBtn = document.querySelector("#end-btn")

const lights = [
    { element: redLight, duration: 4000, colorClass: 'red' },
    { element: yellowLight, duration: 1000, colorClass: 'yellow' },
    { element: greenLight, duration: 3000, colorClass: 'green' },
    { element: yellowLight, duration: 1000, colorClass: 'yellow' }
];

let currentLightIndex = 0;

function turnOffAllLights() {
    lights.forEach(light => light.element.classList.remove('active'));
}

function illuminateLight(index) {
    turnOffAllLights();
    lights[index].element.classList.add('active');
}


function startTrafficLight() {
    illuminateLight(currentLightIndex);

    setTimeout(() => {
        currentLightIndex = (currentLightIndex + 1) % lights.length;
        startTrafficLight();
    }, lights[currentLightIndex].duration);
}

setInterval(() => {
    startBtn.addEventListener("click", () => {
        turnOffAllLights()

        setInterval(() => {
            illuminateLight(1)
            
        })
    })
});




function endBTNSTART() {
    endBtn.addEventListener("click", () => {
        turnOffAllLights();

        illuminateLight(currentLightIndex)
    })
}

endBTNSTART()



window.addEventListener('load', startTrafficLight);