import { useFrame } from '@react-three/fiber';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import React, { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

THREE.ColorManagement.legacyMode = false;

const BoxGeometry = new THREE.BoxGeometry(1, 1, 1)

const floor1Material = new THREE.MeshStandardMaterial({ color: 'limegreen' })
const floor2Material = new THREE.MeshStandardMaterial({ color: 'greenyellow' })
const obstacleMaterial = new THREE.MeshStandardMaterial({ color: 'orangered' })
const wallMaterial = new THREE.MeshStandardMaterial({ color: 'slategrey' })

const BlockStart = ({ position = [0, 0, 0] }) => (
    <group position={position}>
        <mesh geometry={BoxGeometry} material={floor1Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
        {/* <mesh geometry={BoxGeometry} material={obstacleMaterial} scale={[1.5, 1.5, 0.3]} castShadow receiveShadow /> */}
    </group>
)

const BlockSpinner = ({ position = [0, 0, 0] }) => {
    const obstacle = useRef()
    const [speed] = useState(() => (Math.random() + 0.2) * (Math.random() < 0.5 ? -1 : 1))

    useFrame((state) => {

        const time = state.clock.getElapsedTime()
        const rotation = new THREE.Quaternion()
        rotation.setFromEuler(new THREE.Euler(0, -time * speed, 0))
        obstacle.current.setNextKinematicRotation(rotation)

    })

    return (
        <group position={position}>
            <mesh geometry={BoxGeometry} material={floor2Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
            <RigidBody ref={obstacle} type='kinematicPosition' position={[0, 0.3, 0]} restitution={0.2} friction={0}>
                <mesh geometry={BoxGeometry} material={obstacleMaterial} scale={[3.5, 0.3, 0.3]} castShadow receiveShadow />
            </RigidBody>
        </group>
    )
}


const BlockLimbo = ({ position = [0, 0, 0] }) => {
    const obstacle = useRef()
    const [timeOffset] = useState(() => (Math.random() + Math.PI * 2))

    useFrame((state) => {

        const time = state.clock.getElapsedTime()
        const y = Math.sin(time * timeOffset) + 1.5
        obstacle.current.setNextKinematicTranslation({ x: position[0], y: position[1] + y, z: position[2] })
    })

    return (
        <group position={position}>
            <mesh geometry={BoxGeometry} material={floor2Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
            <RigidBody ref={obstacle} type='kinematicPosition' position={[0, 0.3, 0]} restitution={0.2} friction={0}>
                <mesh geometry={BoxGeometry} material={obstacleMaterial} scale={[3.5, 0.3, 0.3]} castShadow receiveShadow />
            </RigidBody>
        </group>
    )
}

const BlockAxe = ({ position = [0, 0, 0] }) => {
    const obstacle = useRef()
    const [timeOffset] = useState(() => (Math.random() + Math.PI * 2))

    useFrame((state) => {

        const time = state.clock.getElapsedTime()
        const x = Math.sin(time * timeOffset) * 1.25
        obstacle.current.setNextKinematicTranslation({ x: position[0] + x, y: position[1] + 0.75, z: position[2] })
    })

    return (
        <group position={position}>
            <mesh geometry={BoxGeometry} material={floor2Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
            <RigidBody ref={obstacle} type='kinematicPosition' position={[0, 0.3, 0]} restitution={0.2} friction={0}>
                <mesh geometry={BoxGeometry} material={obstacleMaterial} scale={[1.5, 1.5, 0.3]} castShadow receiveShadow />
            </RigidBody>
        </group>
    )
}

const BlockEnd = ({ position = [0, 0, 0] }) => (
    <group position={position}>
        <mesh geometry={BoxGeometry} material={floor1Material} position={[0, 0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
        <mesh geometry={BoxGeometry} material={obstacleMaterial} scale={[1.5, 1.5, 0.3]} castShadow receiveShadow />
    </group>
)

const Bounds = ({ length = 1 }) => {
    return (
        <>
            <RigidBody type='fixed' restitution={0.2} friction={0}>
                <mesh
                    position={[2.15, 0.75, - (length * 2) + 2]}
                    geometry={BoxGeometry}
                    material={wallMaterial}
                    scale={[0.3, 2.5, 4 * length]}
                    castShadow
                />
                <mesh
                    position={[-2.15, 0.75, - (length * 2) + 2]}
                    geometry={BoxGeometry}
                    material={wallMaterial}
                    scale={[0.3, 2.5, 4 * length]}
                    receiveShadow
                />
                <mesh
                    position={[0, 0.75, - (length * 4) + 2]}
                    geometry={BoxGeometry}
                    material={wallMaterial}
                    scale={[4, 2.5, 0.3]}
                    receiveShadow
                />

                <CuboidCollider
                    args={[2, 0.1, 2 * length]}
                    position={[0, -0.1, - (length * 2) + 2]}
                    restitution={0.2}
                    friction={1}
                />

            </RigidBody>
        </>
    )
}

const Level = ({ count = 3, types = [BlockSpinner, BlockAxe, BlockLimbo], seed = 0 }) => {

    const blocks = useMemo(() => {
        const blocks = []

        for (let i = 0; i < count; i++) {
            const type = types[Math.floor(Math.random() * types.length)]
            blocks.push(type)
        }
        return blocks
    }, [count, types, seed])

    return (
        <>
            <BlockStart position={[0, 0, 0]} />
            {
                blocks?.map((Block, index) => {
                    return <Block key={index} position={[0, 0, -((index + 1) * 4)]} />
                })
            }
            <BlockEnd position={[0, 0, -(count + 1) * 4]} />
            <Bounds length={count + 2} />
        </>

    )
}

export default Level