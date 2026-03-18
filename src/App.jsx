import { useEffect, useState } from "react";
import FilterBar from "./components/donors/FilterBar";
import DonorList from "./components/donors/DonorList";
import Loader from "./components/ui/Loader";
import Button from "./components/ui/Button";
import Card from "./components/ui/Card";

import { BLOOD_GROUPS } from "./utils/bloodGroups";
import { fetchDonors } from "./services/donorService";

import heroImg from "./assets/hero.png";

import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import StatsGrid from "./components/ui/StatsGrid";
import DonateBanner from "./components/ui/DonateBanner";
import HeroSection from "./components/ui/HeroSection";
import CompatibilityGuide from "./components/donors/CompatibilityGuide";
import DonorSectionHeader from "./components/donors/DonorSectionHeader";

function App() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [searchCity, setSearchCity] = useState("");
  const [requestedMap, setRequestedMap] = useState({});

  useEffect(() => {
    const loadDonors = async () => {
      const data = await fetchDonors();
      setDonors(data);
      setLoading(false);
    };
    loadDonors();
  }, []);

  const handleRequest = (id) => {
    setRequestedMap((prev) => ({ ...prev, [id]: true }));
  };

  const requestedCount = Object.keys(requestedMap).length;

  const filteredDonors = donors.filter((donor) => {
    const bloodMatch = selectedGroup === "All" || donor.bloodGroup === selectedGroup;
    const cityMatch = donor.city.toLowerCase().includes(searchCity.toLowerCase());
    return bloodMatch && cityMatch;
  });

  const availabilityMap = BLOOD_GROUPS.reduce((acc, group) => {
    acc[group] = donors.filter(d => 
      d.available && 
      !requestedMap[d.id] && 
      (group === "All" || d.bloodGroup === group)
    ).length;
    return acc;
  }, {});

  return (
    <div className="min-h-screen pb-24 md:pb-10 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-12 space-y-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          <div className="lg:col-span-4 space-y-8 order-1 lg:order-1 pt-4">
            <StatsGrid 
              donors={donors} 
              loading={loading} 
              requestedCount={requestedCount}
            />
            <DonateBanner />
            <CompatibilityGuide />
          </div>

          <div className="lg:col-span-8 space-y-10 order-2 lg:order-2">
            <HeroSection heroImg={heroImg} />

            <div className="flex flex-col gap-6">
              <DonorSectionHeader 
                count={availabilityMap[selectedGroup]} 
                loading={loading} 
                selectedGroup={selectedGroup}
              />

              <FilterBar
                bloodGroups={BLOOD_GROUPS}
                selectedGroup={selectedGroup}
                setSelectedGroup={setSelectedGroup}
                searchCity={searchCity}
                setSearchCity={setSearchCity}
                availabilityMap={availabilityMap}
              />
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center gap-4">
                <Loader />
                <p className="text-gray-400 font-medium animate-pulse">Fetching heroes near you...</p>
              </div>
            ) : (
              <DonorList
                donors={filteredDonors}
                requestedMap={requestedMap}
                onRequest={handleRequest}
              />
            )}
          </div>
        </div>
      </main>

      <Footer />

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-red-900 text-white py-4 px-8 rounded-[2.5rem] shadow-2xl flex items-center justify-between md:hidden z-50">
        <button className="nav-item-active text-white p-2">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
        </button>
        <button className="opacity-50 hover:opacity-100 transition-opacity">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        </button>
        <button className="bg-white text-red-900 p-4 rounded-full -mt-12 shadow-xl border-4 border-[#FDF2F2]">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
        </button>
        <button className="opacity-50 hover:opacity-100 transition-opacity">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </button>
        <button className="opacity-50 hover:opacity-100 transition-opacity">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        </button>
      </nav>
    </div>
  );
}

export default App;