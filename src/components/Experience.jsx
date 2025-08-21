import { Canvas } from "@react-three/fiber"
import Light from "./Light"
import Level from "./Level"
import { KeyboardControls, OrbitControls } from "@react-three/drei"
import { Physics } from "@react-three/rapier"
import Player from "./Player"
import Interface from "./Interface"
import useGame from "../store/useGame"

const Experience = () => {

  const blocksCount = useGame(state => state.blocksCount)
  const blockSeed = useGame(state => state.blockSeed)
  console.log("🚀 ~ Experience ~ blocksCount:", blocksCount)

  return (
    <KeyboardControls
      map={[
        { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
        { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
        { name: 'leftward', keys: ['ArrowLeft', 'KeyA'] },
        { name: 'rightward', keys: ['ArrowUp', 'KeyD'] },
        { name: 'jump', keys: ['Space'] },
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

        <color args={['#252731']} attach={'background'} />
        <Physics>
          <Light />
          <Level count={blocksCount} blockSeed={blockSeed} />
          <Player />
        </Physics>
      </Canvas>

      <Interface />
    </KeyboardControls>
  )
}

export default Experience