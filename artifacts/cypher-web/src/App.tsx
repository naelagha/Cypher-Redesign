import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import SubscriptionPage from "@/pages/SubscriptionPage";
import QuizPage from "@/pages/QuizPage";
import ProductPage from "@/pages/ProductPage";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

const queryClient = new QueryClient();

/**
 * Robust in-page anchor scrolling for a lazy-loaded SPA.
 * Handles deep-links (/#section on load), cross-page nav (/#section from
 * another route) and same-page hash clicks — waiting for the target to mount
 * and re-correcting after lazy images shift the layout.
 */
function ScrollToHash() {
  const [location] = useLocation();

  useEffect(() => {
    let cancelled = false;

    function scrollToHash() {
      const raw = window.location.hash;
      if (!raw || raw.length < 2) return;
      const id = decodeURIComponent(raw.slice(1));

      let attempts = 0;
      const findAndScroll = (smooth: boolean) => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
          // Correct for layout shifts as lazy images above finish loading.
          window.setTimeout(() => !cancelled && el.scrollIntoView({ block: "start" }), 450);
          window.setTimeout(() => !cancelled && el.scrollIntoView({ block: "start" }), 1000);
        } else if (attempts < 25) {
          attempts++;
          window.setTimeout(() => findAndScroll(smooth), 100);
        }
      };
      findAndScroll(true);
    }

    const t = window.setTimeout(scrollToHash, 60);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, [location]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/subscription" component={SubscriptionPage} />
      <Route path="/quiz" component={QuizPage} />
      <Route path="/coffee/:slug" component={ProductPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <ScrollToHash />
            <Router />
          </WouterRouter>
          <CartDrawer />
          <Toaster />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
