export class FetchClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  getResponse(endpoint) {
    const resPromise = fetch(`${this.baseUrl}/${endpoint}`);

    return resPromise.then((res) => {
      if (res.ok) {
        return res.json();
      }
      throw new Error(
        `Error status: ${res.status}\nStatus text: ${res.statusText}`
      );
    });
  }
}
