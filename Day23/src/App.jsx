import React from 'react'
import AppRoutes from './Routes/AppRoutes';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <div>
      <h1>My App</h1>
        <Navbar />
        <AppRoutes />
    </div>


  );
};

export default App