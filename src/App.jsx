import Header from './v3/Header.jsx';
import Home from './v3/Home.jsx';
import Work from './v3/Work.jsx';
import About from './v3/About.jsx';
import Stack from './v3/Stack.jsx';
import Github from './v3/Github.jsx';
import Achievements from './v3/Achievements.jsx';
import Contact from './v3/Contact.jsx';
import Footer from './v3/Footer.jsx';
import './v3/v3.css';

export default function App() {
  return (
    <div className="v3">
      <Header />
      <main>
        <Home />
        <Work />
        <About />
        <Stack />
        <Github />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
