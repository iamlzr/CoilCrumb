import { useEffect, useRef, useState } from "react";
import { OrderProvider } from "./store";
import Nav, { CartDrawer, Footer, TabBar, Toast } from "./Nav";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Story from "./pages/Story";
import FindUs from "./pages/FindUs";
import Checkout from "./pages/Checkout";

const TITLES: Record<string, string> = {
  home: "Coil & Crumb — Fresh Cronut Bakery · Camden, London",
  menu: "The Tray Today · Coil & Crumb",
  story: "Our Story · Coil & Crumb",
  find: "Find Us & Delivery Zones · Coil & Crumb",
  checkout: "Checkout · Coil & Crumb",
};

const parseHash = () => window.location.hash.replace(/^#\/?/, "") || "home";

function useRoute(): string {
  const [route, setRoute] = useState(parseHash);
  const prevMain = useRef(route.split("/")[0]);

  useEffect(() => {
    const on = () => {
      const next = parseHash();
      const nextMain = next.split("/")[0];
      /* only jump to top when the page actually changes, not for in-page anchors */
      if (nextMain !== prevMain.current) window.scrollTo(0, 0);
      prevMain.current = nextMain;
      setRoute(next);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  return route;
}

function Shell() {
  const route = useRoute();
  const [main, sub] = route.split("/");

  useEffect(() => {
    document.title = TITLES[main] ?? TITLES.home;
  }, [main]);

  return (
    <div className="grain min-h-screen">
      {/* ambient layered background */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(52rem 34rem at 110% -8%, rgba(243,208,132,0.5), transparent 60%), radial-gradient(44rem 30rem at -12% 32%, rgba(243,227,195,0.8), transparent 62%), radial-gradient(40rem 30rem at 85% 88%, rgba(233,213,174,0.55), transparent 60%), #FBF3E2",
        }}
      />

      <Nav route={route} />
      <main className="pb-24 md:pb-0">
        {main === "menu" && <Menu sub={sub} />}
        {main === "story" && <Story />}
        {main === "find" && <FindUs />}
        {main === "checkout" && <Checkout />}
        {main !== "menu" && main !== "story" && main !== "find" && main !== "checkout" && <Home />}
      </main>
      <Footer />
      <TabBar route={route} />
      <CartDrawer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <Shell />
    </OrderProvider>
  );
}
