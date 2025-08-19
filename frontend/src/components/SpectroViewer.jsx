import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function SpectroPoints({ data }) {
    const groupRef = useRef();
    
    // Normalizar dados
    const maxTempo = Math.max(...data.temp);
    const maxCentroid = Math.max(...data.centroid);
    const maxSpread = Math.max(...data.spread);
    
    return (
        <group ref={groupRef}>
            {data.tempo.map((_, index) => (
                <mesh
                    key={index}
                    position={[
                        (data.temp[index] / maxTempo) * 20 - 10,
                        (data.centroid[index] / maxCentroid) * 20 - 10,
                        (data.spread[index] / maxSpread) * 20 - 10
                    ]}
                >
                    <sphereGeometry args={[0.1, 8, 8]} />
                    <meshBasicMaterial color={`hsl(${index * 2}, 70%, 50%)`} />
                </mesh>
            ))}
        </group>
    );
}

function SpectroViewer({ data }) {
    return (
        <div style={{ height: '100vh', width: '100vw' }}>
            <Canvas camera={{ position: [15, 15, 15] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                
                <SpectroPoints data={data} />
                
                <OrbitControls enablePan enableZoom enableRotate />
            </Canvas>
        </div>
    );
}

export default SpectroViewer;