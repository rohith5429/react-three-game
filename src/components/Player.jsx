import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { useRef } from "react";
import * as THREE from 'three';

const Player = () => {
    const [subscribeKeys, getKeys] = useKeyboardControls()
    const ball = useRef();

    useFrame((state, delta) => {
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
        if (jump) {
            impulse.y += impulseStrength
        }

        ball.current.applyImpulse(impulse)
        ball.current.applyTorqueImpulse(torque)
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