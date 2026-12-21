import { FetchClient } from "./clients/FetchClient.js";
import { XhrClient } from "./clients/XhrClient.js";
import { HackerNewsController } from "./HackerNewsController.js";

const API_BASE_URL = "https://hacker-news.firebaseio.com/v0";

const fetchClient = new FetchClient(API_BASE_URL);
const xhrClient = new XhrClient(API_BASE_URL);

const fetchController = new HackerNewsController(fetchClient);
const xhrController = new HackerNewsController(xhrClient);

runAllRequests(fetchController, "Fetch");
runAllRequests(xhrController, "XHR");

function handleResponse(promise, label) {
  promise
    .then((data) => console.log(label, data))
    .catch((error) => console.error(label, error));
}

function runAllRequests(controller, label) {
  handleResponse(controller.getBestStories(), label);
  handleResponse(controller.getTopStories(), label);
  handleResponse(controller.getNewStories(), label);
  handleResponse(controller.getItem(50965083), label);
  handleResponse(controller.getUser("jl"), label);
}
