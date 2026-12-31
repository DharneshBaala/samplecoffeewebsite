import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Story from "./components/Story.jsx";
import MenuSection from "./components/MenuSection.jsx";
import InquirySection from "./components/InquirySection.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#menu">
        Skip to menu
      </a>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <MenuSection />
        <InquirySection />
      </main>
      <Footer />
    </>
  );
}
