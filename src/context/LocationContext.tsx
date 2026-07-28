import React, { createContext, useContext, useState, useEffect } from 'react';
import { City } from '../features/landing/types/landing.types';
import { CITIES } from '../features/landing/data/mockData';

interface LocationContextType {
  selectedCity: City;
  setSelectedCity: (city: City) => void;
  isLocationModalOpen: boolean;
  openLocationModal: () => void;
  closeLocationModal: () => void;
  detectCurrentLocation: () => void;
  isDetecting: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCity, setSelectedCityState] = useState<City>(() => {
    const saved = localStorage.getItem('showtix_selected_city');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return CITIES[0]; // Default: Mumbai
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);

  const setSelectedCity = (city: City) => {
    setSelectedCityState(city);
    localStorage.setItem('showtix_selected_city', JSON.stringify(city));
    setIsLocationModalOpen(false);
  };

  const openLocationModal = () => setIsLocationModalOpen(true);
  const closeLocationModal = () => setIsLocationModalOpen(false);

  const detectCurrentLocation = () => {
    setIsDetecting(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // Simulate GPS lookup mapping to Bengaluru for demo or random major city
          setTimeout(() => {
            const detected = CITIES.find(c => c.id === 'bengaluru') || CITIES[2];
            setSelectedCity(detected);
            setIsDetecting(false);
          }, 800);
        },
        () => {
          setTimeout(() => {
            setIsDetecting(false);
            alert('Unable to retrieve location automatically. Please pick a city manually.');
          }, 600);
        }
      );
    } else {
      setTimeout(() => {
        setIsDetecting(false);
        alert('Geolocation is not supported by your browser.');
      }, 500);
    }
  };

  return (
    <LocationContext.Provider
      value={{
        selectedCity,
        setSelectedCity,
        isLocationModalOpen,
        openLocationModal,
        closeLocationModal,
        detectCurrentLocation,
        isDetecting,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
