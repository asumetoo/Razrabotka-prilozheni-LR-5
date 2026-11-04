class Ajax {
    get(url, callback) {
        return this.send("GET", url, callback);
    }

    delete(url, callback) {
        return this.send("DELETE", url, callback);
    }

    send(method, url, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);
        xhr.timeout = 10000;
        xhr.onload = () => {
            let airlineData = null;
            try {
                airlineData = xhr.responseText ? JSON.parse(xhr.responseText) : null;
            } catch (error) {
                callback(null, xhr.status);
                return;
            }
            callback(airlineData, xhr.status);
        };
        xhr.onerror = () => callback(null, 0);
        xhr.ontimeout = () => callback(null, 0);
        xhr.send();
        return xhr;
    }
}

export const ajax = new Ajax();
