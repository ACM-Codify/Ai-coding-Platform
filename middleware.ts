import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",   // protect ALL dashboard routes
]);

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) {
    auth.protect();   // require login
  }
});

export const config = {
  matcher: [
    "/((?!_next|.*\\..*).*)", // run on all app routes
  ],
};
