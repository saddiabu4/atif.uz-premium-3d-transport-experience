
import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Stars, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Map3D from './three/Map3D';
import { ViewState, Route } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  activeRoute: Route | null;
  setActiveView: (view: ViewState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, activeRoute, setActiveView }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black selection:bg-blue-500/30">
      {/* 3D Background - Persistent across views */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        {!isMobile ? (
          <Canvas shadows dpr={[1, 2]}>
            <Suspense fallback={null}>
              <PerspectiveCamera makeDefault position={[0, 15, 15]} fov={45} />
              <OrbitControls 
                enablePan={false} 
                enableZoom={activeView === 'HOME' || activeView === 'ROUTES'}
                maxPolarAngle={Math.PI / 2.2}
                minDistance={10}
                maxDistance={30}
              />
              
              <color attach="background" args={['#020205']} />
              <fog attach="fog" args={['#020205', 15, 45]} />
              
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#4455ff" />
              <pointLight position={[-10, 5, -10]} intensity={1.5} color="#ff44aa" />
              <spotLight 
                position={[0, 20, 0]} 
                angle={0.3} 
                penumbra={1} 
                intensity={2} 
                castShadow 
                color="#ffffff"
              />
              
              <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
              
              <Map3D activeRoute={activeRoute} activeView={activeView} />
              
              <Environment preset="night" />
            </Suspense>
          </Canvas>
        ) : (
          <div className="w-full h-full bg-[#020205] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.1)_0%,_transparent_70%)]" />
            <img 
              src="https://picsum.photos/seed/map/800/800" 
              alt="Mobile Map Static" 
              className="opacity-40 grayscale blur-sm object-cover w-full h-full"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
              <p className="text-gray-400 font-medium">3D Experience available on desktop</p>
            </div>
          </div>
        )}
      </div>

      {/* UI Layer */}
      <div className="relative z-10 w-full h-full flex flex-col pointer-events-none">
        <Navbar currentView={activeView} onViewChange={setActiveView} />
        
        <main className="flex-1 w-full relative overflow-hidden pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="w-full h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="p-4 text-center text-[10px] text-gray-600 pointer-events-none">
          © 2024 ATIF.UZ - REVOLUTIONIZING INTERCITY TRANSPORT IN UZBEKISTAN
        </footer>
      </div>
    </div>
  );
};

export default Layout;
