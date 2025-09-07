import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Star, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Textarea } from "./components/ui/textarea";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    title: '',
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    fetchRestaurantInfo();
    fetchTestimonials();
  }, []);

  const fetchRestaurantInfo = async () => {
    try {
      const response = await axios.get(`${API}/restaurant-info`);
      setRestaurantInfo(response.data);
    } catch (error) {
      console.error('Error fetching restaurant info:', error);
    }
  };

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${API}/testimonials`);
      setTestimonials(response.data);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/testimonials`, newTestimonial);
      setNewTestimonial({ name: '', title: '', rating: 5, comment: '' });
      fetchTestimonials();
    } catch (error) {
      console.error('Error submitting testimonial:', error);
    }
  };

  const menuData = {
    entrees: [
      { name: "Salade d'Avocat crevettes", description: "Avocat, Crevette, Sauce Cocktail", price: 12 },
      { name: "Salade de Crudités", description: "Laitue, carottes, oignons, Tomates", price: 8 },
      { name: "Œuf Mayonnaise", description: "Œuf dur, laitue, sauce Vinaigrette", price: 5.5 }
    ],
    specialites: [
      { name: "NDOLÉ VIANDE", description: "Plat traditionnel camerounais aux feuilles de ndolé et viande", price: 15 },
      { name: "NDOLÉ POISSON FUMÉ", description: "Ndolé authentique au poisson fumé", price: 18 },
      { name: "NDOLÉ ROYAL", description: "Viande, poisson fumé, crevette dans une sauce ndolé délicieuse", price: 25, originalPrice: 28, isSpecial: true },
      { name: "SAKASAKA", description: "Feuilles de manioc cuisinées selon la tradition congolaise", price: 15 },
      { name: "SAUCE GOMBO", description: "Viande ou poisson fumé en sauce gombo", price: 18 },
      { name: "SAUCE D'ARACHIDE", description: "Viande ou poisson fumé en sauce d'arachide", price: 18 }
    ],
    braises: [
      { name: "POULET BRAISÉ 1/4", description: "Quart de poulet braisé à l'africaine", price: 15 },
      { name: "POULET BRAISÉ ENTIER", description: "Une poule entière braisée ou en bouillon", price: 25, originalPrice: 28, isSpecial: true },
      { name: "PORC BRAISÉ", description: "Porc braisé aux épices africaines", price: 15 },
      { name: "CHÈVRE BRAISÉ (NTABA)", description: "Chèvre braisé ou en bouillon, spécialité franco-africaine", price: 16, originalPrice: 18, isSpecial: true },
      { name: "POISSON BAR BRAISÉ", description: "Bar frais braisé (selon taille)", price: 35, originalPrice: 40, isSpecial: true },
      { name: "MAQUEREAU BRAISÉ", description: "Maquereau braisé aux épices africaines", price: 20 }
    ],
    grillades: [
      { name: "ENTRECÔTE DE BŒUF GRILLÉ", description: "Entrecôte grillée sauce poivre", price: 30, originalPrice: 35, isSpecial: true },
      { name: "CÔTE DE PORC GRILLÉ", description: "Côte de porc grillée aux herbes", price: 20 },
      { name: "BROCHETTE DE BŒUF", description: "4 pièces de brochettes de bœuf grillées", price: 12 },
      { name: "BROCHETTE DE PORC", description: "4 pièces de brochettes de porc grillées", price: 10 }
    ],
    desserts: [
      { name: "TARTE TATIN", description: "Pommes caramélisées, glace vanille", price: 8 },
      { name: "MOUSSE AU CHOCOLAT MAISON", description: "Mousse chocolat avec chantilly", price: 6 },
      { name: "SALADE DE FRUITS EXOTIQUES", description: "Ananas, mangue, fruit de la passion", price: 7 }
    ]
  };

  const accompaniments = [
    "Riz", "Haricots verts", "Semoule", "Plantain frit/vapeur", 
    "Frites pommes de terre", "Bâton de manioc", "Chikuang (manioc)", "Légumes du jour"
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 via-orange-800 to-red-900 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2">LUC-MEDARD & SAVEUR</h1>
              <p className="text-amber-200 text-lg">Une expérience culinaire raffinée où se rencontrent les saveurs authentiques d'Afrique et l'art de vivre à la française</p>
              <p className="text-amber-300 mt-1">Cuisine franco-africaine • Spécialités camerounaises & congolaises</p>
            </div>
            <div className="text-right">
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all"
                onClick={() => window.open('https://wa.me/33686854017?text=Bonjour,%20je%20souhaite%20r%C3%A9server%20une%20table%20au%20restaurant%20LUC-MEDARD%20%26%20SAVEUR', '_blank')}
              >
                <Phone className="w-5 h-5 mr-2" />
                RÉSERVER
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Restaurant Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center p-6 shadow-lg border-amber-200">
              <CardHeader>
                <MapPin className="w-8 h-8 mx-auto text-amber-600 mb-2" />
                <CardTitle className="text-amber-800">ADRESSE</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">9 Rue Boucry, 75018 Paris</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 shadow-lg border-amber-200">
              <CardHeader>
                <Clock className="w-8 h-8 mx-auto text-amber-600 mb-2" />
                <CardTitle className="text-amber-800">HORAIRES</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">7j/7 de 12h00-02h00</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 shadow-lg border-amber-200">
              <CardHeader>
                <Phone className="w-8 h-8 mx-auto text-amber-600 mb-2" />
                <CardTitle className="text-amber-800">RÉSERVATIONS</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">06 86 85 40 17</p>
                <p className="text-gray-700 font-medium">01 42 00 46 70</p>
              </CardContent>
            </Card>
          </div>

          {/* Image Hero */}
          <div className="mb-16">
            <img 
              src="https://customer-assets.emergentagent.com/job_luc-medard-resto/artifacts/93x5dcu3_20250907_011354.jpg" 
              alt="Décor tropical authentique du restaurant"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Accompaniments */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-amber-800 mb-8 text-center">🍽️ Nos Accompagnements</h2>
            <p className="text-center text-gray-700 mb-6">Tous nos plats peuvent être accompagnés de :</p>
            <div className="grid md:grid-cols-4 gap-4">
              {accompaniments.map((item, index) => (
                <div key={index} className="bg-amber-50 p-3 rounded-lg text-center">
                  <span className="text-amber-800 font-medium">• {item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-900 mb-12 text-center">🍽️ Notre Menu Complet</h2>
          
          {/* Entrées */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-800 mb-6">🥗 ENTRÉES</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.entrees.map((item, index) => (
                <Card key={index} className="shadow-lg border-amber-200">
                  <CardHeader>
                    <CardTitle className="text-amber-800">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-amber-600">{item.price}€</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Spécialités Franco-Africaines */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-800 mb-6">🍽️ SPÉCIALITÉS FRANCO-AFRICAINES</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.specialites.map((item, index) => (
                <Card key={index} className="shadow-lg border-amber-200">
                  <CardHeader>
                    <CardTitle className="text-amber-800 flex items-center gap-2">
                      {item.name}
                      {item.isSpecial && <Badge className="bg-red-500">PROMO</Badge>}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold text-amber-600">{item.price}€</p>
                      {item.originalPrice && (
                        <p className="text-lg text-gray-500 line-through">{item.originalPrice}€</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Braisés Africains */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-800 mb-6">🔥 BRAISÉS AFRICAINS</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.braises.map((item, index) => (
                <Card key={index} className="shadow-lg border-amber-200">
                  <CardHeader>
                    <CardTitle className="text-amber-800 flex items-center gap-2">
                      {item.name}
                      {item.isSpecial && <Badge className="bg-red-500">PROMO</Badge>}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold text-amber-600">{item.price}€</p>
                      {item.originalPrice && (
                        <p className="text-lg text-gray-500 line-through">{item.originalPrice}€</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Grillades */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-800 mb-6">🥩 GRILLADES</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.grillades.map((item, index) => (
                <Card key={index} className="shadow-lg border-amber-200">
                  <CardHeader>
                    <CardTitle className="text-amber-800 flex items-center gap-2">
                      {item.name}
                      {item.isSpecial && <Badge className="bg-red-500">PROMO</Badge>}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold text-amber-600">{item.price}€</p>
                      {item.originalPrice && (
                        <p className="text-lg text-gray-500 line-through">{item.originalPrice}€</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Desserts */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-800 mb-6">🍰 DESSERTS</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.desserts.map((item, index) => (
                <Card key={index} className="shadow-lg border-amber-200">
                  <CardHeader>
                    <CardTitle className="text-amber-800">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-amber-600">{item.price}€</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-900 mb-12 text-center">⭐ TÉMOIGNAGES CLIENTS</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <Card key={index} className="shadow-lg border-amber-200">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(testimonial.rating)}
                  </div>
                  <CardTitle className="text-amber-800">{testimonial.name}</CardTitle>
                  {testimonial.title && <CardDescription>{testimonial.title}</CardDescription>}
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add Testimonial Form */}
          <Card className="max-w-2xl mx-auto shadow-lg border-amber-200">
            <CardHeader>
              <CardTitle className="text-amber-800 flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                ✍️ LAISSEZ VOTRE TÉMOIGNAGE
              </CardTitle>
              <CardDescription>Votre avis compte ! Aidez d'autres clients à découvrir notre cuisine franco-africaine authentique.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Votre Nom *</Label>
                  <Input
                    id="name"
                    value={newTestimonial.name}
                    onChange={(e) => setNewTestimonial({...newTestimonial, name: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="title">Votre Titre (optionnel)</Label>
                  <Input
                    id="title"
                    value={newTestimonial.title}
                    onChange={(e) => setNewTestimonial({...newTestimonial, title: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="rating">Votre Note *</Label>
                  <Select value={newTestimonial.rating.toString()} onValueChange={(value) => setNewTestimonial({...newTestimonial, rating: parseInt(value)})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">⭐⭐⭐⭐⭐ Excellent</SelectItem>
                      <SelectItem value="4">⭐⭐⭐⭐ Très bien</SelectItem>
                      <SelectItem value="3">⭐⭐⭐ Bien</SelectItem>
                      <SelectItem value="2">⭐⭐ Correct</SelectItem>
                      <SelectItem value="1">⭐ Peut mieux faire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="comment">Votre Témoignage *</Label>
                  <Textarea
                    id="comment"
                    value={newTestimonial.comment}
                    onChange={(e) => setNewTestimonial({...newTestimonial, comment: e.target.value})}
                    required
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                  📝 Publier mon témoignage
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-amber-900 mb-8 text-center">LUC-MEDARD & SAVEUR</h2>
          <h3 className="text-2xl font-semibold text-amber-800 mb-6 text-center">Notre Histoire</h3>
          
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Depuis 1995, le Restaurant Luc-Medard & Saveur propose une cuisine d'exception dans un cadre élégant et raffiné. 
              Notre chef, passionné par l'art culinaire, sublime les produits de saison avec créativité et respect des traditions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Chaque plat raconte une histoire, celle de notre terroir et de notre savoir-faire, transmis de génération en génération. 
              Nous vous invitons à découvrir une expérience gastronomique unique où se mêlent les saveurs authentiques d'Afrique 
              et l'élégance de la cuisine française.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 via-orange-800 to-red-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-amber-900 mr-4"
              onClick={() => window.open('tel:0686854017', '_blank')}
            >
              <Phone className="w-4 h-4 mr-2" />
              📞 Nous contacter directement
            </Button>
          </div>
          
          <div className="border-t border-amber-600 pt-4">
            <p className="text-amber-200">© 2024 LUC-MEDARD & SAVEUR - Restaurant franco-africain à Paris 18ème</p>
            <p className="text-amber-300 text-sm mt-2">9 Rue Boucry, 75018 Paris | 06 86 85 40 17 | 01 42 00 46 70</p>
          </div>
        </div>
      </footer>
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