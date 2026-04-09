import * as React from 'react';
import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { onSnapshot, collection, query, orderBy, getDocs, addDoc, doc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import Home from '@/src/pages/Home';
import Booking from '@/src/pages/Booking';
import AboutDetail from '@/src/pages/AboutDetail';

// Error Boundary (Simplified for now to avoid lint issues)
function ErrorBoundary({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

// Define Types
export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  icon?: string;
  image?: string;
}

export interface AppSettings {
  currency: string;
}

export interface Slot {
  time: string;
  isBooked: boolean;
  isAvailable: boolean;
}

export interface Availability {
  id: string;
  date: string;
  isClosed: boolean;
  slots: Slot[];
}

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
  createdAt: any;
  status: 'pending' | 'confirmed' | 'cancelled';
}

interface FirebaseContextType {
  services: Service[];
  availability: Availability[];
  bookings: Booking[];
  settings: AppSettings;
  isLoading: boolean;
  user: User | null;
  isAdmin: boolean;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) throw new Error('useFirebase must be used within a FirebaseProvider');
  return context;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<'home' | 'booking' | 'about'>('home');
  const [services, setServices] = useState<Service[]>([]);
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [settings, setSettings] = useState<AppSettings>({ currency: '$' });
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{ date: string, time: string } | null>(null);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsAdmin(user?.email === "jeremyabiera72@gmail.com");
    });
    return () => unsubscribe();
  }, []);

  // Seeding Logic
  useEffect(() => {
    const seedData = async () => {
      // Only attempt seeding if admin is logged in and collections are empty
      if (!isAdmin) return;

      try {
        const servicesSnapshot = await getDocs(collection(db, 'services'));
        if (servicesSnapshot.empty) {
          console.log('Seeding services...');
          const initialServices = [
            {
              name: 'Manicure',
              description: 'Classic nail care including shaping, cuticle work, and a relaxing hand massage.',
              price: 'From $35',
              icon: 'manicure',
              image: 'https://images.unsplash.com/photo-1632345031435-81979cd75139?q=80&w=600&auto=format&fit=crop'
            },
            {
              name: 'Pedicure',
              description: 'Luxurious foot treatment with exfoliation, massage, and perfect polish application.',
              price: 'From $45',
              icon: 'pedicure',
              image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=600&auto=format&fit=crop'
            },
            {
              name: 'Nail Art',
              description: 'Express your personality with custom hand-painted designs and embellishments.',
              price: 'Custom Quote',
              icon: 'art',
              image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop'
            },
            {
              name: 'Gel Polish',
              description: 'Long-lasting, chip-resistant color that stays vibrant for up to 3 weeks.',
              price: 'From $50',
              icon: 'gel',
              image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=600&auto=format&fit=crop'
            },
            {
              name: 'Premium Extensions',
              description: 'High-quality nail extensions for length and strength using premium materials.',
              price: 'From $80',
              icon: 'premium',
              image: 'https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?q=80&w=600&auto=format&fit=crop'
            }
          ];
          for (const service of initialServices) {
            await addDoc(collection(db, 'services'), service);
          }
        }

        const availabilitySnapshot = await getDocs(collection(db, 'availability'));
        if (availabilitySnapshot.empty) {
          console.log('Seeding availability...');
          const today = new Date();
          for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dateString = date.toISOString().split('T')[0];
            
            const slots = [
              { time: '09:00 AM', isBooked: false, isAvailable: true },
              { time: '10:30 AM', isBooked: false, isAvailable: true },
              { time: '01:00 PM', isBooked: false, isAvailable: true },
              { time: '02:30 PM', isBooked: false, isAvailable: true },
              { time: '04:00 PM', isBooked: false, isAvailable: true },
              { time: '05:30 PM', isBooked: false, isAvailable: true }
            ];

            // Use dateString as ID to match admin dashboard expectations
            await setDoc(doc(db, 'availability', dateString), {
              date: dateString,
              isClosed: date.getDay() === 0, // Closed on Sundays
              slots: slots
            });
          }
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'services/availability');
      }
    };

    seedData();
  }, [isAdmin]);

  // Real-time fetching of settings
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'general'), (snapshot) => {
      if (snapshot.exists()) {
        setSettings(snapshot.data() as AppSettings);
      } else if (isAdmin) {
        // Seed default settings if they don't exist
        setDoc(doc(db, 'settings', 'general'), { currency: '$' });
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/general');
    });
    return () => unsubscribe();
  }, [isAdmin]);

  // Real-time fetching of services
  useEffect(() => {
    const q = query(collection(db, 'services'), orderBy('name'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const servicesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Service[];
      setServices(servicesData);
      setIsLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'services');
    });
    return () => unsubscribe();
  }, []);

  // Real-time fetching of availability
  useEffect(() => {
    const q = query(collection(db, 'availability'), orderBy('date'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const availabilityData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Availability[];
      setAvailability(availabilityData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'availability');
    });
    return () => unsubscribe();
  }, []);

  // Real-time fetching of bookings (Admin only)
  useEffect(() => {
    if (!isAdmin) {
      setBookings([]);
      return;
    }
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Booking[];
      setBookings(bookingsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'bookings');
    });
    return () => unsubscribe();
  }, [isAdmin]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Listen for custom navigation events (e.g. from modals)
  useEffect(() => {
    const handleNavigate = (e: any) => {
      if (e.detail === 'booking') {
        setSelectedSlot(null);
        setCurrentPage('booking');
      }
    };
    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  return (
    <FirebaseContext.Provider value={{ services, availability, bookings, settings, isLoading, user, isAdmin }}>
      <div className="min-h-screen flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
        <Navbar onNavigate={(page) => setCurrentPage(page)} />
        
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            {currentPage === 'home' ? (
              <motion.div 
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Home 
                  onBookNow={() => {
                    setSelectedSlot(null);
                    setCurrentPage('booking');
                  }} 
                  onSelectSlot={(date, time) => {
                    setSelectedSlot({ date, time });
                    setCurrentPage('booking');
                  }}
                  onLearnMore={() => setCurrentPage('about')}
                />
              </motion.div>
            ) : currentPage === 'booking' ? (
              <motion.div 
                key="booking"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Booking 
                  onBack={() => setCurrentPage('home')} 
                  selectedSlot={selectedSlot}
                />
              </motion.div>
            ) : (
              <motion.div 
                key="about"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <AboutDetail onBack={() => setCurrentPage('home')} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </FirebaseContext.Provider>
  );
}




