import {ajax} from "../../modules/ajax.js";
import {airlineUrls} from "../../modules/airlineUrls.js";
import {airlineError, airlineText} from "../../modules/airlineHtml.js";
import {AirlineBackButton} from "../../components/airline-back-button/index.js";
import {AirlinesPage} from "../airlines/index.js";
import {AirlinePage} from "../airline/index.js";

export class AirlineFormPage {
    constructor(airlineAppRoot, airlineId = null) {
        this.airlineAppRoot = airlineAppRoot;
        this.airlineId = airlineId;
    }

    returnToAirlines() {
        const airlinePage = this.airlineId === null
            ? new AirlinesPage(this.airlineAppRoot)
            : new AirlinePage(this.airlineAppRoot, this.airlineId);
        airlinePage.render();
    }

    getHTML() {
        return `
            <div id="airline-form-page">
                <h1 class="h2">${this.airlineId === null ? "Добавление" : "Редактирование"} авиакомпании</h1>
                <p class="text-secondary">Поля можно заполнить. Сохранение будет добавлено в ЛР6.</p>
                <p id="airline-message" role="status"></p>
                <div id="airline-form-root"></div>
            </div>
        `;
    }

    getData() {
        const airlineFormRoot = document.getElementById("airline-form-root");
        const airlineMessage = document.getElementById("airline-message");
        if (this.airlineId === null) {
            this.renderData({name: "", description: "", image: "images/plane.svg", flights: []}, airlineFormRoot);
            return;
        }
        airlineMessage.textContent = "Загрузка авиакомпании…";
        ajax.get(airlineUrls.getAirlineById(this.airlineId), (airlineData, status) => {
            if (!airlineFormRoot.isConnected) return;
            if (status !== 200 || !airlineData) {
                airlineMessage.className = "text-danger";
                airlineMessage.textContent = airlineError(airlineData, status);
                return;
            }
            airlineMessage.textContent = "";
            this.renderData(airlineData, airlineFormRoot);
        });
    }

    renderData(airline, airlineFormRoot) {
        const airlineFlights = airline.flights.length ? airline.flights
            : [{number: "", departure: "", destination: ""}];
        let airlineFlightFields = "";
        airlineFlights.forEach((flight, flightIndex) => {
            airlineFlightFields += `
                <fieldset class="border rounded p-3 mb-3">
                    <legend class="float-none w-auto px-2 fs-6">Рейс ${flightIndex + 1}</legend>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label for="flight-number-${flightIndex}" class="form-label">Номер рейса</label>
                            <input id="flight-number-${flightIndex}" class="form-control"
                                value="${airlineText(flight.number)}">
                        </div>
                        <div class="col-md-4">
                            <label for="flight-departure-${flightIndex}" class="form-label">Пункт отправления</label>
                            <input id="flight-departure-${flightIndex}" class="form-control"
                                value="${airlineText(flight.departure)}">
                        </div>
                        <div class="col-md-4">
                            <label for="flight-destination-${flightIndex}" class="form-label">Пункт назначения</label>
                            <input id="flight-destination-${flightIndex}" class="form-control"
                                value="${airlineText(flight.destination)}">
                        </div>
                    </div>
                </fieldset>
            `;
        });
        airlineFormRoot.innerHTML = `
            <form id="airline-form" class="card card-body airline-details">
                <div class="mb-3">
                    <label for="airline-name" class="form-label">Название авиакомпании</label>
                    <input id="airline-name" class="form-control" value="${airlineText(airline.name)}">
                </div>
                <div class="mb-3">
                    <label for="airline-description" class="form-label">Описание</label>
                    <textarea id="airline-description" class="form-control" rows="2">${airlineText(airline.description)}</textarea>
                </div>
                <div class="mb-3">
                    <label for="airline-image" class="form-label">Путь к изображению</label>
                    <input id="airline-image" class="form-control" value="${airlineText(airline.image)}">
                </div>
                ${airlineFlightFields}
            </form>
        `;
        document.getElementById("airline-form").addEventListener("submit", event => event.preventDefault());
    }

    render() {
        this.airlineAppRoot.innerHTML = this.getHTML();
        const airlineBackButton = new AirlineBackButton(document.getElementById("airline-form-page"));
        airlineBackButton.render(this.returnToAirlines.bind(this));
        this.getData();
    }
}
