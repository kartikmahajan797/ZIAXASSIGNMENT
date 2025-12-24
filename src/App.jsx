import React from 'react';
import Dashboard from './Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
}

export default App;
