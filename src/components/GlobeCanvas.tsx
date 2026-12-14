import { Float, Line } from "@react-three/drei"
import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

function latLng(lat: number, lng: number, radius: number) {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lng + 180) * Math.PI) / 180
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

function makeDots(count: number, radius: number) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const gold = new THREE.Color("#E9C735")
  const leaf = new THREE.Color("#A8C95A")
  const green = new THREE.Color("#3D873D")
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    const theta = Math.PI * (3 - Math.sqrt(5)) * i
    positions[i * 3] = Math.cos(theta) * ring * radius
    positions[i * 3 + 1] = y * radius
    positions[i * 3 + 2] = Math.sin(theta) * ring * radius
    const color = i % 19 === 0 ? gold : i % 6 === 0 ? leaf : green
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }
  return { positions, colors }
}

function arcBetween(start: THREE.Vector3, end: THREE.Vector3) {
  const mid = start.clone().add(end).multiplyScalar(0.5)
  mid.normalize().multiplyScalar(start.length() + start.distanceTo(end) * 0.42)
  return new THREE.QuadraticBezierCurve3(start, mid, end).getPoints(56)
}

function Scene() {
  const tilt = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const travellers = useRef<Array<THREE.Mesh | null>>([])
  const dots = useMemo(() => makeDots(1600, 1.32), [])
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(dots.positions, 3))
    geo.setAttribute("color", new THREE.BufferAttribute(dots.colors, 3))
    return geo
  }, [dots])

  const india = useMemo(() => latLng(22, 79, 1.32), [])
  const arcs = useMemo(() => {
    const ends = [
      [50, 8],
      [24, 48],
      [2, 30],
      [14, 104],
      [35, 138],
      [-12, -46],
    ]
    return ends.map(([lat, lng]) => arcBetween(india, latLng(lat, lng, 1.32)))
  }, [india])

  const seeds = useMemo(
    () =>
      [
        [2.1, 0.4, 0.2],
        [-1.8, 1.1, 0.8],
        [0.4, -1.6, 1.7],
        [1.2, 1.5, -1.4],
        [-0.6, -0.4, -2.1],
        [1.7, -0.8, -1.1],
      ] as Array<[number, number, number]>,
    [],
  )

  useFrame((state, delta) => {
    if (spin.current) spin.current.rotation.y += delta * 0.12
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, state.pointer.y * 0.28, 2.4, delta)
      tilt.current.rotation.z = THREE.MathUtils.damp(tilt.current.rotation.z, -state.pointer.x * 0.12, 2.4, delta)
    }
    arcs.forEach((points, index) => {
      const mesh = travellers.current[index]
      if (!mesh) return
      const t = (state.clock.elapsedTime * 0.07 + index * 0.16) % 1
      const point = points[Math.floor(t * (points.length - 1))]
      mesh.position.copy(point)
    })
  })

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <points geometry={geometry}>
          <pointsMaterial size={0.016} vertexColors transparent opacity={0.9} sizeAttenuation depthWrite={false} />
        </points>
        <mesh>
          <sphereGeometry args={[1.46, 48, 48]} />
          <meshBasicMaterial color="#A8C95A" transparent opacity={0.06} side={THREE.BackSide} />
        </mesh>
        <mesh rotation={[Math.PI / 2.15, 0.2, 0.15]}>
          <torusGeometry args={[1.52, 0.004, 8, 140]} />
          <meshBasicMaterial color="#E9C735" transparent opacity={0.45} />
        </mesh>
        <mesh position={india}>
          <sphereGeometry args={[0.045, 18, 18]} />
          <meshBasicMaterial color="#E9C735" />
        </mesh>
        <mesh position={india}>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshBasicMaterial color="#E9C735" transparent opacity={0.28} />
        </mesh>
        {arcs.map((points, index) => (
          <Line
            key={index}
            points={points.map((point) => [point.x, point.y, point.z] as [number, number, number])}
            color={index % 2 === 0 ? "#E9C735" : "#A8C95A"}
            transparent
            opacity={0.7}
            lineWidth={1}
          />
        ))}
        {arcs.map((_, index) => (
          <mesh
            key={`traveller-${index}`}
            ref={(node) => {
              travellers.current[index] = node
            }}
          >
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshBasicMaterial color="#F8F6E9" />
          </mesh>
        ))}
      </group>
      {seeds.map((position, index) => (
        <Float key={position.join("-")} speed={1.4} rotationIntensity={0.4} floatIntensity={0.7}>
          <mesh position={position}>
            <icosahedronGeometry args={[index % 2 === 0 ? 0.035 : 0.05, 0]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#E9C735" : "#A8C95A"} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function GlobeCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 4.2], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 2, 3]} intensity={1.3} />
      <Scene />
    </Canvas>
  )
}
