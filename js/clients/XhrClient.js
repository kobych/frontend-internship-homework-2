export class XhrClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  getResponse(endpoint) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", `${this.baseUrl}/${endpoint}`);
      xhr.responseType = "json";
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status <= 299) {
          resolve(xhr.response);
        } else {
          reject(
            Error(`Error status: ${xhr.status}\nStatus text: ${xhr.statusText}`)
          );
        }
      };
      xhr.onerror = () => reject(Error("Network error"));
      xhr.send();
    });
  }
}
