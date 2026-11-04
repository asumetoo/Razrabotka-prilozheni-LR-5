import {AirlinesPage} from "./pages/airlines/index.js";

const airlineAppRoot = document.getElementById("airline-app");

const showAirlines = () => {
    const airlinesPage = new AirlinesPage(airlineAppRoot);
    airlinesPage.render();
};

document.getElementById("airline-home-button").addEventListener("click", showAirlines);
showAirlines();
