import './App.css';
import Header from './components/Header/Header.jsx';
import Home from './views/Home/Home.jsx';
import About from './views/About/About.jsx';
import Projects from './views/Projects/Projects.jsx';
import Contact from './views/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {

  return (
      <div className='telas'>
        <Header/>
        <main>
          <Home id="home"/>
          <About id="sobre"/>
          <Projects id="projetos"/>
          <Contact id="contatos"/>
        </main>
        <Footer/>
      </div>
   )
}

export default App
