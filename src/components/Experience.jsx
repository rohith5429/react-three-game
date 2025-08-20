import { Canvas } from "@react-three/fiber"
import Light from "./Light"
import Level from "./Level"
import { KeyboardControls, OrbitControls } from "@react-three/drei"
import { Physics } from "@react-three/rapier"
import Player from "./Player"

const Experience = () => {
  return (
    <KeyboardControls
      map={[
        { name: 'forward', keys: [ 'ArrowUp', 'KeyW' ] },
        { name: 'backward', keys: [ 'ArrowDown', 'KeyS' ] },
        { name: 'leftward', keys: [ 'ArrowLeft', 'KeyA' ] },
        { name: 'rightward', keys: [ 'ArrowUp', 'KeyD' ] },
        { name: 'jump', keys: [ 'Space' ] },
      ]}
    >

      <Canvas
        shadows
        camera={{
          fov: 45,
          near: 0.1,
          far: 200,
          position: [2.5, 4, 6]
        }}
      >
        <OrbitControls makeDefault />

        <Physics debug>
          <Light />
          <Level />
          <Player />
        </Physics>
      </Canvas>
    </KeyboardControls>
  )
}

export default Experience