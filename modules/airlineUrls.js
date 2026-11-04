class AirlineUrls {
    constructor() {
        this.baseUrl = "http://localhost:3000";
    }

    getAirlines(airlineName = "") {
        return `${this.baseUrl}/airlines?name=${encodeURIComponent(airlineName.trim())}`;
    }

    getAirlineById(airlineId) {
        return `${this.baseUrl}/airlines/${airlineId}`;
    }

    deleteAirlineById(airlineId) {
        return `${this.baseUrl}/airlines/${airlineId}`;
    }
}

export const airlineUrls = new AirlineUrls();
