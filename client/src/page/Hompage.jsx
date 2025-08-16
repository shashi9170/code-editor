import React from 'react';
import { HeroSection , Footer } from "../components/index";


export default function Homepage() {

  return (
    <div className="flex flex-col">

      <div>
        <HeroSection />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}