import { useEffect, lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { initAnalytics, trackPageView } from "@/lib/analytics";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ScrollReveal from "@/components/ScrollReveal";

// Route-level code-splitting: the landing page stays eager; secondary routes
// load on demand so the initial bundle stays lean (performance = conversion).
const NotFound = lazy(() => import("@/pages/not-found"));
const SubscriptionPage = lazy(() => import("@/pages/SubscriptionPage"));
const QuizPage = lazy(() => import("@/pages/QuizPage"));
const ProductPage = lazy(() => import("@/pages/ProductPage"));
const MachinePage = lazy(() => import("@/pages/MachinePage"));
const NobilityPage = lazy(() => import("@/pages/NobilityPage"));
const GeishaPage = lazy(() => import("@/pages/GeishaPage"));
const GearPage = lazy(() => import("@/pages/GearPage"));
const CapsulesPage = lazy(() => import("@/pages/CapsulesPage"));
const StoryPage = lazy(() => import("@/pages/StoryPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const WholesalePage = lazy(() => import("@/pages/WholesalePage"));
const NabtihPage = lazy(() => import("@/pages/NabtihPage"));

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
    <Suspense fallback={<div className="min-h-[60vh] bg-[#F4EBDB]" aria-busy="true" />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/subscription" component={SubscriptionPage} />
        <Route path="/quiz" component={QuizPage} />
        <Route path="/coffee/:slug" component={ProductPage} />
        <Route path="/machine/:slug" component={MachinePage} />
        <Route path="/nobility" component={NobilityPage} />
        <Route path="/geisha" component={GeishaPage} />
        <Route path="/brew-gear" component={GearPage} />
        <Route path="/capsules" component={CapsulesPage} />
        <Route path="/our-story" component={StoryPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/wholesale" component={WholesalePage} />
        <Route path="/nabtih" component={NabtihPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function AnalyticsTracker() {
  const [location] = useLocation();
  useEffect(() => { initAnalytics(); }, []);
  useEffect(() => { trackPageView(location); }, [location]);
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <ScrollToHash />
            <AnalyticsTracker />
            <ScrollReveal />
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
