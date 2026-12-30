
export default {
  async fetch(request, env) {
    return new Response("Malix Digital is coming soon!", {
      headers: {
        "content-type": "text/plain"
      }
    });
  }
};

