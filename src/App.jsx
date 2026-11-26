import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import PersonalDetails from './PersonalDetails/PersonalDetails';
import School from './Props & Events Handlers & Conditional Rendering& Rendering list/School';

function App() {
  return (
    <div>
    <PersonalDetails />
    <School/>
    </div>
  );
}

export default App
