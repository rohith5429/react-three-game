import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useRef } from "react"
import * as THREE from 'three'

const Light = () => {
    const light = useRef()
    const { scene } = useThree()
    const helper = useRef()

    // useEffect(() => {
    //     if (light.current) {
    //         // create helper and add to scene
    //         helper.current = new THREE.DirectionalLightHelper(light.current, 1, 0xff0000)
    //         scene.add(helper.current)
    //     }
    //     return () => {
    //         if (helper.current) scene.remove(helper.current)
    //     }
    // }, [scene])

    useFrame((state) => {
        if (!light.current) return

        light.current.position.z = state.camera.position.z - 4
        light.current.target.position.z = state.camera.position.z - 4
        light.current.target.updateMatrixWorld()
        if (helper.current) helper.current.update()
    })

    return (
        <>
            <directionalLight
                ref={light}
                castShadow
                position={[4, 4, 1]}
                intensity={1.5}
                shadow-mapSize={[1024, 1024]}
                shadow-camera-near={1}
                shadow-camera-far={10}
                shadow-camera-top={10}
                shadow-camera-right={10}
                shadow-camera-bottom={-10}
                shadow-camera-left={-10}
            />
            <ambientLight intensity={0.5} />
        </>
    )
}

export default Light