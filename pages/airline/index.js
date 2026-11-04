import {ajax} from "../../modules/ajax.js";
import {airlineUrls} from "../../modules/airlineUrls.js";
import {airlineError} from "../../modules/airlineHtml.js";
import {AirlineDetails} from "../../components/airline-details/index.js";
import {AirlineBackButton} from "../../components/airline-back-button/index.js";
import {AirlinesPage} from "../airlines/index.js";
import {AirlineFormPage} from "../airline-form/index.js";

export class AirlinePage {
    constructor(airlineAppRoot, airlineId) {
        this.airlineAppRoot = airlineAppRoot;
        this.airlineId = Number(airlineId);
    }

    returnToAirlines() {
        const airlinesPage = new AirlinesPage(this.airlineAppRoot);
        airlinesPage.render();
    }

    getHTML() {
        return '<div id="airline-page"><p id="airline-message" role="status">Загрузка авиакомпании…</p></div>';
    }

    getData() {
        const airlinePageRoot = document.getElementById("airline-page");
        const airlineMessage = document.getElementById("airline-message");
        ajax.get(airlineUrls.getAirlineById(this.airlineId), (airlineData, status) => {
            if (!airlinePageRoot.isConnected) return;
            if (status !== 200 || !airlineData) {
                airlineMessage.className = "text-danger";
                airlineMessage.textContent = airlineError(airlineData, status);
                return;
            }
            airlineMessage.textContent = "";
            this.renderData(airlineData, airlinePageRoot);
        });
    }

    renderData(airline, airlinePageRoot) {
        const airlineDetails = new AirlineDetails(airlinePageRoot);
        airlineDetails.render(airline);
        airlinePageRoot.insertAdjacentHTML("beforeend", `
            <button id="edit-airline-button" type="button" class="btn btn-primary">
                Редактировать авиакомпанию
            </button>
        `);
        document.getElementById("edit-airline-button").addEventListener("click", () => {
            const airlineFormPage = new AirlineFormPage(this.airlineAppRoot, this.airlineId);
            airlineFormPage.render();
        });
    }

    render() {
        this.airlineAppRoot.innerHTML = this.getHTML();
        const airlineBackButton = new AirlineBackButton(document.getElementById("airline-page"));
        airlineBackButton.render(this.returnToAirlines.bind(this));
        this.getData();
    }
}
