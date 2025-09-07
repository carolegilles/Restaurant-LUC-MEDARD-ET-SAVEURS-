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

      {/* Section avec image de crevette et texte "NOS SPÉCIALITÉS FRANCO-AFRICAINES" */}
      <div className="relative mb-16 w-full">
        <div 
          className="h-96 w-full bg-cover bg-center relative"
          style={{
            backgroundImage: "url('https://customer-assets.emergentagent.com/job_medard-gastro/artifacts/cturuniv_Screenshot_20240818_024215_WeChat.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <div className="bg-orange-500 text-white px-8 py-4 rounded-full shadow-2xl max-w-full">
              <h2 className="text-2xl md:text-3xl font-bold text-center">NOS SPÉCIALITÉS FRANCO-AFRICAINES</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section - Copier/Coller exact */}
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

        {/* Nos Accompagnements Section - Copier/Coller exact de la 4ème capture */}
        <div className="border-2 border-orange-500 rounded-lg p-8 w-full max-w-4xl mx-auto mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-3">
              <span className="text-2xl">🍽️</span>
            </div>
            <h3 className="text-orange-500 text-2xl md:text-3xl font-bold text-center">NOS ACCOMPAGNEMENTS</h3>
          </div>
          
          <p className="text-white text-xl text-center mb-8">Tous nos plats peuvent être accompagnés de :</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Riz</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Haricots verts</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Semoule</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Plantain frit/vapeur</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Frites pommes de terre</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Bâton de manioc</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Chikuang (manioc)</p>
            </div>
            <div className="bg-slate-600 rounded-lg p-4 text-center">
              <p className="text-white font-medium">• Légumes du jour</p>
            </div>
          </div>
        </div>

        {/* ENTRÉES Section - Copier/Coller exact de la 5ème capture */}
        <div className="w-full max-w-4xl mx-auto mb-16">
          {/* Titre ENTRÉES avec bordure orange */}
          <div className="border-2 border-orange-500 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                <span className="text-2xl">🥗</span>
              </div>
              <h3 className="text-orange-500 text-3xl md:text-4xl font-bold">NOS ENTRÉES</h3>
            </div>
          </div>

          {/* Liste des entrées */}
          <div className="space-y-6">
            {/* Salade d'Avocat crevettes */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">Salade d'Avocat crevettes</h4>
                <span className="text-orange-500 text-2xl font-bold">12€</span>
              </div>
              <p className="text-gray-400 text-lg">Avocat, Crevette, Sauce Cocktail</p>
            </div>

            {/* Salade de Crudités */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">Salade de Crudités</h4>
                <span className="text-orange-500 text-2xl font-bold">8€</span>
              </div>
              <p className="text-gray-400 text-lg">Laitue, carottes, oignons, Tomates</p>
            </div>

            {/* Œuf Mayonnaise */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">Œuf Mayonnaise</h4>
                <span className="text-orange-500 text-2xl font-bold">5,50€</span>
              </div>
              <p className="text-gray-400 text-lg">Œuf dur, laitue, sauce Vinaigrette</p>
            </div>
          </div>

        {/* Espace de fond noir entre la verdure et les entrées */}
        <div className="w-full h-16 bg-black mb-8"></div>

        {/* SPÉCIALITÉS FRANCO-AFRICAINES Section - Copier/Coller exact de la 6ème capture */}
        <div className="w-full mb-16">
          {/* Image de décoration tropicale du restaurant - étirée sur toute la largeur */}
          <div 
            className="h-32 w-screen bg-cover bg-center relative -mx-6 md:-mx-8 lg:-mx-12 mb-8 overflow-hidden"
            style={{
              backgroundImage: "url('https://customer-assets.emergentagent.com/job_medard-gastro/artifacts/11eequxw_20250907_011323.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "brightness(1.4) contrast(1.1) saturate(1.2)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent"></div>
          </div>

          {/* Titre SPÉCIALITÉS FRANCO-AFRICAINES avec bordure orange */}
          <div className="border-2 border-orange-500 rounded-lg p-6 mb-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                <span className="text-2xl">🍽️</span>
              </div>
              <h3 className="text-orange-500 text-2xl md:text-3xl font-bold text-center">SPÉCIALITÉS FRANCO-AFRICAINES</h3>
            </div>
          </div>

          {/* Liste des spécialités */}
          <div className="space-y-6">
            {/* NDOLÉ VIANDE */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">NDOLÉ VIANDE</h4>
                <span className="text-orange-500 text-2xl font-bold">15€</span>
              </div>
              <p className="text-gray-400 text-lg">Plat traditionnel camerounais aux feuilles de ndolé et viande</p>
            </div>

            {/* NDOLÉ POISSON FUMÉ */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">NDOLÉ POISSON FUMÉ</h4>
                <span className="text-orange-500 text-2xl font-bold">18€</span>
              </div>
              <p className="text-gray-400 text-lg">Ndolé authentique au poisson fumé</p>
            </div>

            {/* NDOLÉ ROYAL */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">NDOLÉ ROYAL</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500 text-xl line-through">28€</span>
                  <span className="text-orange-500 text-2xl font-bold">25€</span>
                </div>
              </div>
              <p className="text-gray-400 text-lg">Viande, poisson fumé, crevette dans une sauce ndolé délicieuse</p>
            </div>

            {/* SAKASAKA */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">SAKASAKA</h4>
                <span className="text-orange-500 text-2xl font-bold">15€</span>
              </div>
              <p className="text-gray-400 text-lg">Feuilles de manioc cuisinées selon la tradition congolaise</p>
            </div>

            {/* SAUCE GOMBO */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">SAUCE GOMBO</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500 text-2xl font-bold">18€ - 20€</span>
                </div>
              </div>
              <p className="text-gray-400 text-lg">Viande ou poisson fumé en sauce gombo</p>
            </div>

            {/* SAUCE D'ARACHIDE */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-white text-2xl font-bold">SAUCE D'ARACHIDE</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500 text-2xl font-bold">18€ - 20€</span>
                </div>
              </div>
              <p className="text-gray-400 text-lg">Viande ou poisson fumé en sauce d'arachide</p>
            </div>
          </div>
        </div>

        {/* BRAISÉS AFRICAINS Section - avec poulet en fond d'écran pour réduire la longueur */}
        <div className="w-full max-w-4xl mx-auto mb-16">
          {/* Titre BRAISÉS AFRICAINS avec bordure orange */}
          <div className="border-2 border-orange-500 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                <span className="text-2xl">🔥</span>
              </div>
              <h3 className="text-orange-500 text-2xl md:text-3xl font-bold text-center">BRAISÉS AFRICAINS</h3>
            </div>
          </div>

          {/* Liste des braisés */}
          <div className="space-y-6 relative p-8 rounded-lg">
            <div className="relative z-10 space-y-6">
              {/* POULET BRAISÉ 1/2 */}
              <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white text-2xl font-bold">POULET BRAISÉ 1/2</h4>
                  <span className="text-orange-500 text-2xl font-bold">15€</span>
                </div>
                <p className="text-gray-400 text-lg">Quart de poulet braisé à l'africaine</p>
              </div>

              {/* POULE BRAISÉ ENTIÈRE */}
              <div 
                className="bg-gray-800/30 rounded-lg p-6 border border-gray-700 relative overflow-hidden"
                style={{
                  backgroundImage: "url('https://customer-assets.emergentagent.com/job_medard-gastro/artifacts/q4h24upm_Screenshot_20240229_085255.jpg')",
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center center",
                  transform: "scaleX(1.4) scaleY(0.8)",
                  filter: "brightness(1.3) contrast(1.2) saturate(1.3)",
                }}
              >
                <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
                <div className="relative z-10" style={{ transform: "scaleX(0.71) scaleY(1.25)" }}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white text-2xl font-bold">POULE BRAISÉ ENTIÈRE</h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-500 text-xl line-through">28€</span>
                      <span className="text-orange-500 text-2xl font-bold">25€</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-lg">Poule dure entière braisée ou en bouillon</p>
                </div>
              </div>
                <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white text-2xl font-bold">POULE BRAISÉ ENTIÈRE</h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-500 text-xl line-through">28€</span>
                      <span className="text-orange-500 text-2xl font-bold">25€</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-lg">Poule dure entière braisée ou en bouillon</p>
                </div>
              </div>

              {/* PORC BRAISÉ */}
              <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white text-2xl font-bold">PORC BRAISÉ</h4>
                  <span className="text-orange-500 text-2xl font-bold">15€</span>
                </div>
                <p className="text-gray-400 text-lg">Porc braisé aux épices africaines</p>
              </div>

              {/* CHÈVRE BRAISÉ (NTABA) */}
              <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white text-2xl font-bold">CHÈVRE BRAISÉ (NTABA)</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500 text-xl line-through">18€</span>
                    <span className="text-orange-500 text-2xl font-bold">16€</span>
                  </div>
                </div>
                <p className="text-gray-400 text-lg">Chèvre braisé ou en bouillon, spécialité franco-africaine</p>
              </div>

              {/* POISSON BAR BRAISÉ */}
              <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white text-2xl font-bold">POISSON BAR BRAISÉ</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500 text-xl line-through">40€</span>
                    <span className="text-orange-500 text-2xl font-bold">35€</span>
                  </div>
                </div>
                <p className="text-gray-400 text-lg">Bar frais braisé (selon taille)</p>
              </div>

              {/* MAQUEREAU BRAISÉ */}
              <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white text-2xl font-bold">MAQUEREAU BRAISÉ</h4>
                  <span className="text-orange-500 text-2xl font-bold">20€</span>
                </div>
                <p className="text-gray-400 text-lg">Maquereau braisé aux épices africaines</p>
              </div>
            </div>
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