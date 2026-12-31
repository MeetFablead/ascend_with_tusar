import { useState } from 'react';
import CheckoutView from './components/CheckoutView';
import LandingPage from './components/LandingPage';
import './App.css';

function App() {
  const [view, setView] = useState('landing');

  const openCheckout = () => {
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToLanding = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return view === 'checkout' ? (
    <CheckoutView onBack={backToLanding} />
  ) : (
    <LandingPage onReserveClick={openCheckout} />
  );
}

export default App;
