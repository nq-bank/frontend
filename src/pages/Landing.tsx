import SiteHeader from "../components/landing/site-header";
import Hero from "../components/landing/hero";
import Products from "../components/landing/products";
import Features from "../components/landing/features";
import Calculator from "../components/landing/calculator";
import MobileApp from "../components/landing/mobile-app";
import Faq from "../components/landing/faq";
import SiteFooter from "../components/landing/site-footer";

export default function Landing() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Products />
        <Features />
        <Calculator />
        <MobileApp />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
