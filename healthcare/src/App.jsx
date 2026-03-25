// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import HACCPImplementation from "./pages/services/HACCPImplementation";
import Labeling from "./pages/services/Labeling";
import ShelfLife from "./pages/services/ShelfLife";
import ImportExport from "./pages/services/ImportExport";
import FacilityPlanning from "./pages/services/FacilityPlanning";
import FAQ from "./pages/services/FAQ";

import Industries from "./pages/Industries";
import AlcoholicBeverages from "./pages/industries/AlcoholicBeverages";
import IngredientsAdditives from "./pages/industries/IngredientsAdditives";
// import Nuts from './pages/industries/Nuts'
// import ChildFood from './pages/industries/ChildFood'
// import Spices from './pages/industries/Spices'
// import AnimalFeed from './pages/industries/AnimalFeed'
// import Grains from './pages/industries/Grains'
// import Confectionery from './pages/industries/Confectionery'
// import FishSeafood from './pages/industries/FishSeafood'
// import MeatProducts from './pages/industries/MeatProducts'
// import DairyProducts from './pages/industries/DairyProducts'
// import FruitsVegetables from './pages/industries/FruitsVegetables'
// import Slaughterhouse from './pages/industries/Slaughterhouse'

import About from "./pages/About";
import News from "./pages/about/News";
import NewsPost from "./pages/about/NewsPost";

import Products from "./pages/Products";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminNewPost from "./pages/admin/AdminNewPost";
import AdminEditPost from "./pages/admin/AdminEditPost";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main */}
        <Route path="/home" element={<Home />} />

        {/* Services */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/haccp" element={<HACCPImplementation />} />
        <Route path="/services/labeling" element={<Labeling />} />
        <Route path="/services/shelf-life" element={<ShelfLife />} />
        <Route path="/services/import-export" element={<ImportExport />} />
        <Route
          path="/services/facility-planning"
          element={<FacilityPlanning />}
        />
        <Route path="/services/faq" element={<FAQ />} />

        {/* Industries */}
        <Route path="/industries" element={<Industries />} />
        <Route
          path="/industries/alcoholic-beverages"
          element={<AlcoholicBeverages />}
        />
        <Route
          path="/industries/ingredients-additives"
          element={<IngredientsAdditives />}
        />
        {/* <Route path="/industries/nuts" element={<Nuts />} />
        <Route path="/industries/child-food" element={<ChildFood />} />
        <Route path="/industries/spices" element={<Spices />} />
        <Route path="/industries/animal-feed" element={<AnimalFeed />} />
        <Route path="/industries/grains" element={<Grains />} />
        <Route path="/industries/confectionery" element={<Confectionery />} />
        <Route path="/industries/fish-seafood" element={<FishSeafood />} />
        <Route path="/industries/meat-products" element={<MeatProducts />} />
        <Route path="/industries/dairy-products" element={<DairyProducts />} />
        <Route path="/industries/fruits-vegetables" element={<FruitsVegetables />} />
        <Route path="/industries/slaughterhouse" element={<Slaughterhouse />} /> */}

        {/* About */}
        <Route path="/about" element={<About />} />
        <Route path="/about/news" element={<News />} />
        <Route path="/about/news/:slug" element={<NewsPost />} />

        {/* Products */}
        <Route path="/products" element={<Products />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/posts/new" element={<AdminNewPost />} />
        <Route path="/admin/posts/edit/:id" element={<AdminEditPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
