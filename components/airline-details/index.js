import {airlineText} from "../../modules/airlineHtml.js";

export class AirlineDetails {
    constructor(airlinePageRoot) {
        this.airlinePageRoot = airlinePageRoot;
    }

    getHTML(airline) {
        let flightRows = "";
        airline.flights.forEach(flight => {
            flightRows += `
                <tr>
                    <td>${airlineText(flight.number)}</td>
                    <td>${airlineText(flight.departure)}</td>
                    <td>${airlineText(flight.destination)}</td>
                </tr>
            `;
        });
        return `
            <article class="card mb-4 airline-details">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img class="img-fluid detail-image" src="${airlineText(airline.image)}"
                            alt="Пассажирский самолёт">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h1 class="card-title h3">${airlineText(airline.name)}</h1>
                            <p class="card-text">${airlineText(airline.description)}</p>
                        </div>
                    </div>
                </div>
            </article>
            <h2 class="h4">Авиарейсы</h2>
            <div class="table-responsive airline-details">
                <table class="table table-bordered bg-white">
                    <thead class="table-light">
                        <tr>
                            <th scope="col">Рейс</th>
                            <th scope="col">Пункт отправления</th>
                            <th scope="col">Пункт назначения</th>
                        </tr>
                    </thead>
                    <tbody>${flightRows || '<tr><td colspan="3">Рейсов пока нет.</td></tr>'}</tbody>
                </table>
            </div>
        `;
    }

    render(airline) {
        this.airlinePageRoot.insertAdjacentHTML("beforeend", this.getHTML(airline));
    }
}
