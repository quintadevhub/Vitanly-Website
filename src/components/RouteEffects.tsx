import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const titles: Record<string, string> = {
  "/": "VITANLY | Personalised Nutrition & Diet Plans",
  "/programs": "Programs & Plans | VITANLY",
  "/weight-loss": "Healthy Weight Loss | VITANLY",
  "/weight-gain": "Healthy Weight Gain | VITANLY",
  "/healthy-lifestyle": "Healthy Lifestyle | VITANLY",
  "/philosophy": "Our Philosophy | VITANLY",
  "/about": "About | VITANLY",
  "/contact": "Contact | VITANLY",
  "/how-it-works": "How It Works | VITANLY",
  "/guides": "Nutrition Guides | VITANLY",
  "/resources": "Resources | VITANLY",
  "/faq": "FAQ | VITANLY",
  "/login": "Login | VITANLY",
  "/signup": "Create Account | VITANLY",
  "/reset-password": "Reset Password | VITANLY",
  "/health-assessment": "Health Assessment | VITANLY",
  "/dashboard": "Dashboard | VITANLY",
  "/admin": "Admin | VITANLY",
  "/privacy-policy": "Privacy Policy | VITANLY",
  "/terms": "Terms & Conditions | VITANLY",
};

export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Start each page at the top, or at its anchor
  useEffect(() => {
    document.title = titles[pathname] ?? "Page Not Found | VITANLY";

    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  // Password reset links always open the form for a new password
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        navigate("/reset-password", { replace: true });
      }
    });

    return () => data.subscription.unsubscribe();
  }, [navigate]);

  return null;
}
