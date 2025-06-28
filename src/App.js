import './App.css';
import Hero from './components/Hero/hero';
import About from './components/About/about';
import Skills from './components/About/Skills/skills';
import Resume from './components/About/Resume/Resume';
import Service from './components/Service/Service';
import Contact from './components/Contact/Contact';
import Footer from './components/footer/footer';


function App() {
  return (
    <div>

      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Resume></Resume>
      <Service></Service>
      <Contact></Contact>
      <Footer></Footer>

    </div>
  );
}

export default App;
