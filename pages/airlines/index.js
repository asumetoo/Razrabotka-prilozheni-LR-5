import {ajax} from "../../modules/ajax.js";
import {airlineUrls} from "../../modules/airlineUrls.js";
import {airlineError} from "../../modules/airlineHtml.js";
import {AirlineCard} from "../../components/airline-card/index.js";
import {AirlinePage} from "../airline/index.js";
import {AirlineFormPage} from "../airline-form/index.js";

export class AirlinesPage {
    constructor(airlineAppRoot) {
        this.airlineAppRoot = airlineAppRoot;
        this.airlineNameFilter = "";
        this.airlineRequestNumber = 0;
    }

    getHTML() {
        return `
            <h1 class="h2">Авиакомпании</h1>
            <p class="text-secondary">Выберите авиакомпанию, чтобы посмотреть её рейсы.</p>
            <div class="overflow-auto mb-4">
                <div class="btn-group" role="group" aria-label="Выбор авиакомпании">
                    <button type="button" class="btn btn-outline-primary text-nowrap active"
                        data-airline-filter="" aria-pressed="true">Все</button>
                    <button type="button" class="btn btn-outline-primary text-nowrap"
                        data-airline-filter="Аэрофлот" aria-pressed="false">Аэрофлот</button>
                    <button type="button" class="btn btn-outline-primary text-nowrap"
                        data-airline-filter="S7 Airlines" aria-pressed="false">S7 Airlines</button>
                    <button type="button" class="btn btn-outline-primary text-nowrap"
                        data-airline-filter="Победа" aria-pressed="false">Победа</button>
                </div>
            </div>
            <div class="row g-3 align-items-end mb-4">
                <div class="col-md-7">
                    <label for="airline-name-filter" class="form-label">Фильтр по названию</label>
                    <input id="airline-name-filter" type="search" class="form-control"
                        placeholder="Например, S7 Airlines">
                </div>
                <div class="col-md-5">
                    <button id="add-airline-button" type="button" class="btn btn-primary">
                        Добавить авиакомпанию
                    </button>
                </div>
            </div>
            <p id="airline-message" role="status"></p>
            <div id="airline-cards" class="d-flex flex-wrap gap-4"></div>
        `;
    }

    openAirline(event) {
        const airlinePage = new AirlinePage(this.airlineAppRoot, event.currentTarget.dataset.airlineId);
        airlinePage.render();
    }

    addAirline() {
        const airlineFormPage = new AirlineFormPage(this.airlineAppRoot);
        airlineFormPage.render();
    }

    deleteAirline(event) {
        const airlineButton = event.currentTarget;
        airlineButton.disabled = true;
        const airlineMessage = document.getElementById("airline-message");
        ajax.delete(airlineUrls.deleteAirlineById(airlineButton.dataset.airlineId), (airlineData, status) => {
            if (!airlineMessage.isConnected) return;
            if (status === 204) {
                this.getData();
            } else {
                airlineButton.disabled = false;
                airlineMessage.className = "text-danger";
                airlineMessage.textContent = airlineError(airlineData, status);
            }
        });
    }

    getData() {
        const airlineCardsRoot = document.getElementById("airline-cards");
        const airlineMessage = document.getElementById("airline-message");
        const airlineRequestNumber = ++this.airlineRequestNumber;
        airlineCardsRoot.innerHTML = "";
        airlineMessage.className = "text-secondary";
        airlineMessage.textContent = "Загрузка авиакомпаний…";
        document.querySelectorAll("[data-airline-filter]").forEach(button => {
            const selected = button.dataset.airlineFilter.toLowerCase()
                === this.airlineNameFilter.trim().toLowerCase();
            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
        });
        ajax.get(airlineUrls.getAirlines(this.airlineNameFilter), (airlineData, status) => {
            if (!airlineCardsRoot.isConnected || airlineRequestNumber !== this.airlineRequestNumber) return;
            if (status !== 200 || !Array.isArray(airlineData)) {
                airlineMessage.className = "text-danger";
                airlineMessage.textContent = airlineError(airlineData, status);
                return;
            }
            airlineMessage.textContent = airlineData.length === 0 ? "Авиакомпании не найдены." : "";
            this.renderData(airlineData, airlineCardsRoot);
        });
    }

    renderData(airlines, airlineCardsRoot) {
        airlines.forEach(airline => {
            const airlineCard = new AirlineCard(airlineCardsRoot);
            airlineCard.render(airline, this.openAirline.bind(this), this.deleteAirline.bind(this));
        });
    }

    render() {
        this.airlineAppRoot.innerHTML = this.getHTML();
        document.querySelectorAll("[data-airline-filter]").forEach(button => {
            button.addEventListener("click", () => {
                this.airlineNameFilter = button.dataset.airlineFilter;
                document.getElementById("airline-name-filter").value = this.airlineNameFilter;
                this.getData();
            });
        });
        document.getElementById("airline-name-filter").addEventListener("input", event => {
            this.airlineNameFilter = event.currentTarget.value;
            this.getData();
        });
        document.getElementById("add-airline-button").addEventListener("click", this.addAirline.bind(this));
        this.getData();
    }
}
