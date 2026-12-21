export class HackerNewsController {
  constructor(client) {
    this.client = client;
  }

  getBestStories() {
    return this.client.getResponse("beststories.json");
  }

  getNewStories() {
    return this.client.getResponse("newstories.json");
  }

  getTopStories() {
    return this.client.getResponse("topstories.json");
  }

  getItem(id) {
    return this.client.getResponse(`item/${id}.json`);
  }

  getUser(username) {
    return this.client.getResponse(`user/${username}.json`);
  }
}
