import * as THREE from 'three/webgpu'
import * as TSL from 'three/tsl'
import { Suspense, useEffect, useLayoutEffect, useState, useRef } from 'react'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import { CameraShake, OrbitControls, Environment, Sky, Loader } from '@react-three/drei'
import { useControls, folder } from 'leva'
import Model from './Model'

function Rig() {
  const [vec] = useState(() => new THREE.Vector3())
  const { camera, mouse } = useThree()
  useFrame(() => camera.position.lerp(vec.set(mouse.x * 2, 1, 60), 0.05))
  return <CameraShake maxYaw={0.01} maxPitch={0.01} maxRoll={0.01} yawFrequency={0.5} pitchFrequency={0.5} rollFrequency={0.4} />
}

export default function App() {
  return (
    <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 160, 160], fov: 20 }}>
      <fog attach="fog" args={['#cafaff', 70, 100]} />
      <Suspense fallback={null}>
        <ambientLight intensity={0.5 * Math.PI} />
        <Model position={[-4.5, -4, 0]} rotation={[0, -2.8, 0]} />
        <spotLight position={[50, 50, -30]} decay={0} intensity={Math.PI} castShadow />
        <pointLight position={[-10, -10, -10]} color="red" decay={0} intensity={3 * Math.PI} />
        <pointLight position={[0, -5, 5]} decay={0} intensity={0.5 * Math.PI} />
        <directionalLight position={[0, -5, 0]} color="red" decay={0} intensity={2 * Math.PI} />
        <Environment preset="warehouse" />
        <Rig />
      </Suspense>
      <OrbitControls makeDefault />
    </Canvas>
  )
}
