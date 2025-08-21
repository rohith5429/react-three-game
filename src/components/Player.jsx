import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { RigidBody, useRapier } from "@react-three/rapier";
import { useEffect, useRef, useState } from "react";
import * as THREE from 'three';
import useGame from "../store/useGame";

const Player = () => {
    const [subscribeKeys, getKeys] = useKeyboardControls()
    const ball = useRef();
    const { rapier, world } = useRapier();
    const rapierWorld = world

    const [ smoothedCameraPosition ] = useState(() => new THREE.Vector3(10,10,10))
    const [ smoothedCameraTarget ] = useState(() => new THREE.Vector3())

    const start = useGame((state) => state.start)
    const end = useGame((state) => state.end)
    const restart = useGame((state) => state.restart)
    const blocksCount = useGame((state) => state.blocksCount)

    const jump = () => {
        const origin = ball.current.translation()
        console.log("🚀 ~ jump ~ jump:", origin.y - 0.31)
        origin.y -= 0.31
        const direction = { x: 0, y: -1, z: 0 }
        const ray = new rapier.Ray(origin, direction)
        console.log("🚀 ~ jump ~ jump: 1", ray)
        const hit = rapierWorld.castRay(ray, 10, true)
        console.log("🚀 ~ jump ~ hit:", hit)

        if (hit.timeOfImpact < 0.15) {
            ball.current.applyImpulse({ x: 0, y: 0.5, z: 0 })
        }
    }

    const reset = () => {
        ball.current.setTranslation({ x: 0, y: 1, z: 0 })
        ball.current.setLinvel({ x: 0, y:0, z: 0 })
        ball.current.setAngvel({ x:0, y:0, z: 1 })
    }

    useEffect(() => {

        const unSubscribeReset = useGame.subscribe(
            (state) => state.phase,
            (value) => {
                if (value === 'ready') {
                    reset()
                }
            }
        )


        const unSubscribeJump = subscribeKeys(
            (state) => state.jump,
            (value) => {
                if (value) {
                    jump()
                }
            }
        )

        const unSubscribeAny = subscribeKeys(() => {
            start()
        })


        return () => {
            unSubscribeJump()
            unSubscribeReset()
            unSubscribeAny()
        }
    }, [])

    useFrame((state, delta) => {

        // controls
        const { forward, backward, leftward, rightward, jump } = getKeys()
        const impulse = { x: 0, y: 0, z: 0 }
        const torque = { x: 0, y: 0, z: 0 }

        const impulseStrength = 0.6 * delta
        const torqueStrength = 0.2 * delta

        if (forward) {
            impulse.z -= impulseStrength
            torque.x -= torqueStrength
        }
        if (backward) {
            impulse.z += impulseStrength
            torque.x += torqueStrength
        }
        if (leftward) {
            impulse.x -= impulseStrength
            torque.z += torqueStrength
        }
        if (rightward) {
            impulse.x += impulseStrength
            torque.z -= torqueStrength
        }

        ball.current.applyImpulse(impulse)
        ball.current.applyTorqueImpulse(torque)

        // camera
        const ballPosition = ball.current.translation()

        const cameraPosition = new THREE.Vector3()
        cameraPosition.copy(ballPosition)
        cameraPosition.z += 2.25
        cameraPosition.y += 0.65

        const cameraTarget = new THREE.Vector3()
        cameraTarget.copy(ballPosition)
        cameraTarget.y += 0.30

        smoothedCameraPosition.lerp(cameraPosition, 5 * delta)
        smoothedCameraTarget.lerp(cameraTarget, 5 * delta)

        state.camera.position.copy(smoothedCameraPosition)
        state.camera.lookAt(smoothedCameraTarget)

        if (ballPosition.z < -(blocksCount * 4 + 2)) {
            end()
        }

        if (ballPosition.y < -4) {
            restart()
        }

    })

    return (
        <RigidBody
            ref={ball}
            colliders="ball"
            restitution={0.2}
            friction={1}
            position={[0, 1, 0]}
            linearDamping={0.5}
            angularDamping={0.5}
        >
            <mesh castShadow>
                <icosahedronGeometry args={[0.3, 1]} />
                <meshStandardMaterial flatShading color={'mediumpurple'} />
            </mesh>
        </RigidBody>
    )
}

export default Player