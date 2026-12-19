import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Characters from './pages/Characters.jsx';
import Random from './pages/Random.jsx';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.wrapper}>
      <Header />

      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/random" element={<Random />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
