import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HowItWorks from './components/HowItWorks';
import SellerBenefits from './components/SellerBenefits';
import BuyerBenefits from './components/BuyerBenefits';
import About from './components/About';
import EBook from './components/EbookWebinarPage';
import HeroSection from './components/HeroSection';
import WhatIsSection from './components/WhatIsSection';
import ProcessSection from './components/ProcessSection';
import StatsSection from './components/StatsSection';
import TeamSection from './components/TeamSection';
import TestimonialsSection from './components/TestimonialsSection';
import ListingsSection from './components/ListingsSection';
import FunFacts from './components/FunFacts.tsx'; // <-- This is the fixed line
import FAQ from './components/FAQ';


interface PlaceholderProps {
  title: string;
}

const PlaceholderPage = ({ title }: PlaceholderProps) => (
  <div className="pt-40 min-h-screen flex items-start justify-center text-center">
    <h1 className="text-4xl md:text-5xl font-bold text-emerald-600 tracking-tight">
      {title}
    </h1>
  </div>
);

const Home = () => {
  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      <HeroSection />
      <WhatIsSection />
      <ProcessSection />
      <StatsSection />
      <TeamSection />
      <TestimonialsSection />
      <ListingsSection />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/seller-benefits" element={<SellerBenefits />} />
          <Route path="/buyer-benefits" element={<BuyerBenefits />} />
          <Route path="/about" element={<About />} />
          <Route path="/e-book" element={<EBook />} />
          <Route path="/fun-facts" element={<FunFacts />} />
          <Route path="/faqs" element={<FAQ />} />
          <Route path="/webinar" element={<PlaceholderPage title="Live Webinar" />} />
        </Routes>
      </Layout>
    </Router>
  );
}
