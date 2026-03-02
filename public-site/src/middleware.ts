// src/middleware.ts
import { defineMiddleware } from "astro/middleware";

export const onRequest = defineMiddleware(
  ({ request, redirect, url }, next) => {
    const acceptLanguage = request.headers.get("accept-language") || "";
    const isItalian = acceptLanguage.toLowerCase().startsWith("it");

    // If visiting root and browser is Italian → redirect to /it/
    if (url.pathname === "/" && isItalian) {
      return redirect("/it/");
    }

    return next();
  },
);
