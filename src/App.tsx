
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import { MotionConfig } from "framer-motion";

import Footer from "./components/Footer";
import Header from "./components/Header";
import PageLoader from "./components/PageLoader";
import RouteEffects from "./components/RouteEffects";
import SaleTicker from "./components/christmas/SaleTicker";
import OfferPopup from "./components/christmas/OfferPopup";
import DietFormHost from "./components/christmas/DietFormHost";
import { FloatingSocial } from "./components/SocialIcons";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import WeightLoss from "./pages/WeightLoss";
import WeightGain from "./pages/WeightGain";
import HealthyLifestyle from "./pages/HealthyLifestyle";
import HowItWorks from "./pages/HowItWorks";
import Guides from "./pages/Guides";
import Resources from "./pages/Resources";
import FAQ from "./pages/FAQ";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import HealthAssessment from "./pages/HealthAssessment";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

import Philosophy from "./sections/PhilosophyIntro";
import Programs from "./sections/ProgramsIntro";

function PlaceholderPage({
  title,
  eyebrow,
  text,
}: {
  title: string;
  eyebrow: string;
  text: string;
}) {
  return (
    <section className="flex min-h-screen items-center justify-center bg-[#F7F4EC] px-6">
      <div className="text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#075B32]">
          {eyebrow}
        </p>

        <h1 className="mt-5 text-5xl font-light tracking-[-0.05em] text-[#17352A] md:text-7xl">
          {title}
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#17352A]/55">
          {text}
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-[#075B32] px-7 py-4 text-xs font-semibold text-white transition-colors hover:bg-[#064927]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <RouteEffects />
      <PageLoader />

      {/* Christmas sale bar: hides itself when the sale ends */}
      <SaleTicker />

      <div className="min-h-screen bg-[#F7F4EC] pt-[var(--sale-bar-h,0px)] text-[#17352A]">
        <Header />

        <main>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Programs */}
            <Route path="/programs" element={<Programs />} />

            {/* Weight management */}
            <Route path="/weight-loss" element={<WeightLoss />} />
            <Route path="/weight-gain" element={<WeightGain />} />

            {/* Healthy lifestyle */}
            <Route
              path="/healthy-lifestyle"
              element={<HealthyLifestyle />}
            />

            {/* Philosophy */}
            <Route path="/philosophy" element={<Philosophy />} />

            {/* About and contact */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* How it works */}
            <Route path="/how-it-works" element={<HowItWorks />} />

            {/* Guides and resources */}
            <Route path="/guides" element={<Guides />} />
            <Route path="/resources" element={<Resources />} />

            {/* FAQ */}
            <Route path="/faq" element={<FAQ />} />

            {/* Authentication */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Health assessment */}
            <Route
              path="/health-assessment"
              element={<HealthAssessment />}
            />

            {/* Client dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Admin dashboard */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Privacy policy */}
            <Route
              path="/privacy-policy"
              element={
                <PlaceholderPage
                  eyebrow="Legal"
                  title="Privacy Policy"
                  text="Our privacy policy is being prepared. For any question about your data, write to info@vitanly.in."
                />
              }
            />

            {/* Terms and conditions */}
            <Route
              path="/terms"
              element={
                <PlaceholderPage
                  eyebrow="Legal"
                  title="Terms & Conditions"
                  text="Our terms are being prepared. For any question, write to info@vitanly.in."
                />
              }
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <PlaceholderPage
                  eyebrow="404"
                  title="Page Not Found"
                  text="The page you are looking for does not exist or has moved."
                />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>

      {/* Christmas offer pop-up and the shared diet plan form it opens */}
      <FloatingSocial />
      <OfferPopup />
      <DietFormHost />
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
