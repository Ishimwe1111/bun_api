Bun.serve({
  port: 3000,

  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return new Response("Ahabanza");
    }

    if (url.pathname === "/about") {
      return new Response("Ibyerekeye");
    }

    return new Response("Ntibyabonetse", { status: 404 });
  }
});