
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Line, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { CITIES } from '../../constants.tsx';
import { Route, ViewState } from '../../types';

interface Map3DProps {
  activeRoute: Route | null;
  activeView: ViewState;
}

const Map3D: React.FC<Map3DProps> = ({ activeRoute, activeView }) => {
  const busRef = useRef<THREE.Mesh>(null);
  
  // Calculate route curve if active
  const routeCurve = useMemo(() => {
    if (!activeRoute) return null;
    const fromCity = CITIES.find(c => c.id === activeRoute.from);
    const toCity = CITIES.find(c => c.id === activeRoute.to);
    if (!fromCity || !toCity) return null;

    const start = new THREE.Vector3(...fromCity.coords);
    const end = new THREE.Vector3(...toCity.coords);
    
    // Create an arched curve
    const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    midPoint.y += 2.5; // Arch height
    
    return new THREE.QuadraticBezierCurve3(start, midPoint, end);
  }, [activeRoute]);

  const routePoints = useMemo(() => {
    if (!routeCurve) return [];
    return routeCurve.getPoints(50);
  }, [routeCurve]);

  useFrame(({ clock }) => {
    if (busRef.current && routeCurve) {
      const t = (clock.getElapsedTime() * 0.2) % 1;
      const position = routeCurve.getPoint(t);
      busRef.current.position.copy(position);
      
      // Orient bus towards path
      const nextT = (t + 0.01) % 1;
      const nextPosition = routeCurve.getPoint(nextT);
      busRef.current.lookAt(nextPosition);
    }
  });

  return (
    <group>
      {/* Uzbekistan Base Shape (Abstract Stylized) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.2, 0]}>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial 
          color="#0a0a15" 
          transparent 
          opacity={0.8}
        />
      </mesh>

      {/* Grid Floor */}
      <gridHelper args={[60, 40, 0x3344ff, 0x111122]} position={[0, -0.1, 0]} />

      {/* Cities Visualization */}
      {CITIES.map((city) => (
        <group key={city.id} position={city.coords}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh castShadow>
              <sphereGeometry args={[0.25, 16, 16]} />
              <meshStandardMaterial 
                color={activeRoute?.from === city.id || activeRoute?.to === city.id ? "#3b82f6" : "#444"} 
                emissive={activeRoute?.from === city.id || activeRoute?.to === city.id ? "#3b82f6" : "#000"}
                emissiveIntensity={2}
              />
            </mesh>
            <Text
              position={[0, 0.8, 0]}
              fontSize={0.4}
              color="white"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
            >
              {city.name}
            </Text>
          </Float>
          
          {/* Ground Shadow/Pulse */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
            <circleGeometry args={[0.5, 32]} />
            <meshBasicMaterial color="#3b82f6" transparent opacity={0.1} />
          </mesh>
        </group>
      ))}

      {/* Animated Route Line */}
      {routeCurve && (
        <group>
          <Line
            points={routePoints}
            color="#3b82f6"
            lineWidth={3}
            dashed={false}
          />
          
          {/* Moving Bus Mesh */}
          <mesh ref={busRef} castShadow>
            <boxGeometry args={[0.6, 0.3, 1]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#3b82f6" 
              emissiveIntensity={1}
            />
            {/* Bus Lights */}
            <pointLight intensity={2} distance={2} color="#3b82f6" />
          </mesh>
        </group>
      )}

      {/* General Map Atmosphere Elements */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <ringGeometry args={[15, 25, 64]} />
        <meshBasicMaterial color="#1a1a3a" transparent opacity={0.2} />
      </mesh>
    </group>
  );
};

export default Map3D;
