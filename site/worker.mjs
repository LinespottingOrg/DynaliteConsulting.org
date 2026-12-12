const APEX = "dynaliteconsulting.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === `www.${APEX}` || url.hostname === "dynalite.linespotting.com") {
      url.hostname = APEX;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (path === "/privacypolicy") {
      return Response.redirect("https://linespotting.com/privacy-policy/", 301);
    }
    return env.ASSETS.fetch(request);
  },
};
