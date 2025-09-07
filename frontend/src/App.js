import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";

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
        <div className="border-2 border-orange-500 rounded-lg p-8 w-full max-w-2xl mb-16">
          <h2 className="text-orange-500 text-3xl font-bold mb-8">Nous Trouver</h2>
          
          {/* Adresse */}
          <div className="flex items-center justify-center mb-6">
            <MapPin className="w-6 h-6 text-red-500 mr-3" />
            <div className="text-center">
              <p className="text-orange-500 font-bold text-xl">ADRESSE :</p>
              <p className="text-white text-lg font-medium">9 Rue Boucry, 75018 Paris</p>
            </div>
          </div>

          {/* Horaires */}
          <div className="flex items-center justify-center mb-6">
            <Clock className="w-6 h-6 text-red-500 mr-3" />
            <div className="text-center">
              <p className="text-orange-500 font-bold text-xl">HORAIRES :</p>
              <p className="text-white text-lg font-medium">7j/7 de 12h00-02h00</p>
            </div>
          </div>

          {/* Réservations */}
          <div className="flex items-center justify-center">
            <Phone className="w-6 h-6 text-gray-400 mr-3" />
            <div className="text-center">
              <p className="text-orange-500 font-bold text-xl">RÉSERVATIONS :</p>
              <p className="text-green-400 text-lg font-bold">06 86 85 40 17</p>
              <p className="text-green-400 text-lg font-bold">01 42 00 46 70</p>
            </div>
          </div>
        </div>
      </div>

      {/* Spécialités Section avec image de crevettes */}
      <div className="relative mb-16 w-full">
        <div 
          className="h-96 w-full bg-cover bg-center relative"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(255,102,0,0.8), rgba(255,102,0,0.6)), url('https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-orange-500 text-white px-16 py-6 rounded-full shadow-2xl">
              <h2 className="text-3xl md:text-4xl font-bold whitespace-nowrap">Nos Spécialités Franco-Africaines</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="px-6 py-16 text-center">
        <div className="mb-8">
          <h2 className="text-6xl md:text-7xl font-bold mb-4">
            <span className="text-white">Notre </span>
            <span className="text-orange-500">Menu</span>
          </h2>
          <h2 className="text-6xl md:text-7xl font-bold text-orange-500">
            Complet
          </h2>
        </div>

        {/* Nos Section Start */}
        <div className="border-2 border-orange-500 rounded-lg p-8 w-full max-w-2xl mx-auto">
          <div className="flex items-center justify-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
              <span className="text-2xl">🍽️</span>
            </div>
            <h3 className="text-orange-500 text-3xl font-bold">Nos</h3>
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