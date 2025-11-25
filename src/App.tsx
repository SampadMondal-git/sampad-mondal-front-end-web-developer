import FirstPage from "./components/hero.tsx";
import About from "./components/about.tsx";
import Skills from "./components/skills.tsx";
import Portfolio from "./components/portfolio.tsx";
import Contact from "./components/contact.tsx";
import Footer from "./components/footer.tsx";
function App() {
    return (
        <>
            <FirstPage />
            <About />
            <Skills />
            <Portfolio />
            <Contact />
            <Footer />
        </>
    );
}

export default App;