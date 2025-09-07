import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Phone, MapPin } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4">
        <div className="text-orange-500 text-2xl font-bold">RESTAURANT</div>
        <Button 
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full"
          onClick={() => window.open('https://wa.me/33686854017?text=Bonjour,%20je%20souhaite%20r%C3%A9server%20une%20table%20au%20restaurant%20LUC-MEDARD%20%26%20SAVEUR', '_blank')}
        >
          <Phone className="w-5 h-5 mr-2" />
          Réserver
        </Button>
      </header>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
        {/* Main Title */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            <span className="text-orange-500">LUC-MEDARD</span>
          </h1>
          <h1 className="text-6xl md:text-8xl font-bold">
            <span className="text-green-400">& SAVEUR</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-white text-lg md:text-xl mb-8 max-w-4xl leading-relaxed">
          Une expérience culinaire raffinée où se rencontrent les saveurs authentiques d'Afrique et l'art de vivre à la française.
        </p>

        {/* Specialties */}
        <p className="text-orange-500 text-lg md:text-xl mb-16 font-medium">
          Cuisine franco-africaine • Spécialités camerounaises & congolaises
        </p>

        {/* Nous Trouver Section */}
        <div className="border-2 border-orange-500 rounded-lg p-8 w-full max-w-md">
          <h2 className="text-orange-500 text-2xl font-bold mb-6">Nous Trouver</h2>
          
          <div className="flex items-center mb-4">
            <MapPin className="w-6 h-6 text-red-500 mr-3" />
            <div className="text-left">
              <p className="text-orange-500 font-bold">ADRESSE :</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;