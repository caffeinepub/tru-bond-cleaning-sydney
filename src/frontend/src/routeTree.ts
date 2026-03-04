import { createRootRoute, createRoute } from "@tanstack/react-router";
import { RootLayout } from "./components/layout/RootLayout";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { CarpetCleaningPage } from "./pages/services/CarpetCleaningPage";
import { EndOfLeasePage } from "./pages/services/EndOfLeasePage";
import { MoveInCleaningPage } from "./pages/services/MoveInCleaningPage";
import { OvenCleaningPage } from "./pages/services/OvenCleaningPage";
import { WindowCleaningPage } from "./pages/services/WindowCleaningPage";

const rootRoute = createRootRoute({
  component: RootLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const endOfLeaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/end-of-lease-cleaning",
  component: EndOfLeasePage,
});

const carpetCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/carpet-cleaning",
  component: CarpetCleaningPage,
});

const windowCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/window-cleaning",
  component: WindowCleaningPage,
});

const ovenCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/oven-cleaning",
  component: OvenCleaningPage,
});

const moveInCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/move-in-cleaning",
  component: MoveInCleaningPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

export const routeTree = rootRoute.addChildren([
  homeRoute,
  endOfLeaseRoute,
  carpetCleaningRoute,
  windowCleaningRoute,
  ovenCleaningRoute,
  moveInCleaningRoute,
  aboutRoute,
  contactRoute,
]);
