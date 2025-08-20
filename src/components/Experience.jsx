import { Canvas } from "@react-three/fiber"
import Light from "./Light"
import Level from "./Level"
import { OrbitControls } from "@react-three/drei"
import { Physics } from "@react-three/rapier"

const Experience = () => {
  return (
    <Canvas>
      <OrbitControls makeDefault />

      <Physics debug>
        <Light />
        <Level />
      </Physics>
    </Canvas>
  )
}

export default Experience