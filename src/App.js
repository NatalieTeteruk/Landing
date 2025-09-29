import Home from './components/Home/Home';
import './App.css';
import Header from './components/Header/Header';
import Info from './components/InfoLinks/Info';
import Partners from './components/Partners/Partners';
import Section5 from './components/Section5/Section5';
import Recommendation from './components/Recommendation/Recommendation';
import Owners from './components/Owners/Owners';
import Map from './components/Map/Map';
import Section6 from './components/Section6/Section6';
import Section7 from './components/Section7/Section7';
import Contact from './components/Contact/Contact';
import Content from './components/Content/Content';
import Footer from './components/Footer/Footer';

function App() {
return(
  <div>
    <Header />
    <Home />
    <Info />
    <Partners />
    <Section5 />
    <Recommendation />
    <Owners />
    <Map />
    <Section6 />
    <Section7 />
    <Contact />
    <Content/>
    <Footer />
  </div>
)
 
}

export default App;
