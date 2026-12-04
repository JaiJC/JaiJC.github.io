import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import { skills, Skill } from '../../data/skills';
import { useTheme } from '../../contexts/ThemeContext';

interface MouseControls {
  isPressed: boolean;
  startX: number;
  startY: number;
  autoRotationSpeed: number;
  pointerId: number | null;
}

interface WordSphereProps {
  radius: number;
  words: typeof skills;
  isDarkMode: boolean;
}

interface WordProps {
  position: [number, number, number];
  text: string;
  onClick: () => void;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  id: string;
  isDarkMode: boolean;
}

const Word: React.FC<WordProps> = ({ position, text, onClick, isHovered, onHover, id, isDarkMode }) => {
  const { camera, size } = useThree();
  const textRef = useRef<THREE.Mesh>(null);

  // Calculate responsive font size based on viewport width
  const getFontSize = () => {
    const width = size.width;
    if (width < 640) return 0.40; // mobile
    if (width < 768) return 0.46; // tablet
    return 0.55; // desktop
  };

  useFrame(() => {
    if (textRef.current) {
      textRef.current.lookAt(camera.position);
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0}
      floatIntensity={0.1}
      floatingRange={[-0.15, 0.15]}
    >
      <Text
        ref={textRef}
        position={position}
        fontSize={getFontSize()}
        color={isHovered ? '#FF0000' : (isDarkMode ? '#FFFFFF' : '#000000')}
        anchorX="center"
        anchorY="middle"
        onClick={onClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'grab';
          onHover(null);
        }}
        outlineWidth={0.02}
        outlineColor="#ffffff"
        maxWidth={5}
      >
        {text}
      </Text>
    </Float>
  );
};

const WordSphere = ({ radius, words, isDarkMode }: WordSphereProps) => {
  const groupRef = useRef<THREE.Group>(null);

  const initialAutoRotationSpeed = 0.005;
  const wordProximitySlowRadius = 3.0;
  const minRotationSpeed = 0.0005;
  const hoverRotationSpeed = 0.0012;
  const DRAG_THRESHOLD = 5;

  const mouseControlsRef = useRef<MouseControls>({
    isPressed: false,
    startX: 0,
    startY: 0,
    autoRotationSpeed: initialAutoRotationSpeed,
    pointerId: null,
  });
  
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  const draggedSincePressRef = useRef(false);
  
  const wordPositionsRef = useRef<THREE.Vector3[]>(
    words.map((word, idx) => {
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const i = idx + 1;
      const phi = 2 * Math.PI * i / goldenRatio;
      const theta = Math.acos(1 - 2 * i / words.length);

      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(theta);

      return new THREE.Vector3(x, y, z);
    })
  );

  const handleWordHover = (id: string | null) => {
    setHoveredWord(id);
  };

  const dragVelocityRef = useRef(new THREE.Vector2(0, 0));

  const applyDragRotation = (group: THREE.Group, camera: THREE.Camera, vel: THREE.Vector2) => {
    const up = camera.up.clone().normalize();
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir).normalize();
    const right = new THREE.Vector3().crossVectors(dir, up).normalize();

    if (vel.x) group.rotateOnWorldAxis(right, vel.x);
    if (vel.y) group.rotateOnWorldAxis(up, vel.y);
  };

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const controls = mouseControlsRef.current;

    let targetSpeed = initialAutoRotationSpeed;

    if (hoveredWord) {
      targetSpeed = hoverRotationSpeed;
    } else {
      const cameraPosition = new THREE.Vector3(0, 0, 20);
      let closestDistance = Infinity;

      wordPositionsRef.current.forEach((wordPosition) => {
        const worldPosition = wordPosition.clone();
        groupRef.current!.updateWorldMatrix(true, false);
        worldPosition.applyMatrix4(groupRef.current!.matrixWorld);
        const distance = cameraPosition.distanceTo(worldPosition);
        closestDistance = Math.min(closestDistance, distance);
      });

      if (closestDistance < wordProximitySlowRadius) {
        const proximityFactor = Math.pow(closestDistance / wordProximitySlowRadius, 2);
        targetSpeed = minRotationSpeed + (initialAutoRotationSpeed - minRotationSpeed) * proximityFactor;
      } else {
        targetSpeed = initialAutoRotationSpeed;
      }
    }

    const vel = dragVelocityRef.current;

    if (controls.isPressed || isDragging) {
      if (vel.lengthSq() > 0) {
        applyDragRotation(groupRef.current, state.camera, vel);
        vel.multiplyScalar(0.85);
      }
    } else if (vel.lengthSq() > 1e-6) {
      applyDragRotation(groupRef.current, state.camera, vel);
      vel.multiplyScalar(0.92);
    } else {
      controls.autoRotationSpeed = THREE.MathUtils.lerp(
        controls.autoRotationSpeed,
        targetSpeed,
        0.15
      );
      groupRef.current.rotation.y += controls.autoRotationSpeed * (delta * 60);
    }
  });

  const handleWordClick = (projectLink: string) => {
    if (!draggedSincePressRef.current) {
      navigate(projectLink);
    }
  };

  useEffect(() => {
    const clearPress = () => {
      const controls = mouseControlsRef.current;
      if (controls.isPressed) {
        controls.isPressed = false;
        setIsDragging(false);
        document.body.style.cursor = 'auto';
      }
    };
    
    window.addEventListener('pointerup', clearPress);
    window.addEventListener('pointercancel', clearPress);
    
    return () => {
      window.removeEventListener('pointerup', clearPress);
      window.removeEventListener('pointercancel', clearPress);
    };
  }, []);

  return (
    <group
      ref={groupRef}
      onPointerEnter={() => {
        document.body.style.cursor = 'grab';
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        const event = e as unknown as PointerEvent;

        if (event.pointerType === 'mouse' && event.button !== 0) return;

        const controls = mouseControlsRef.current;
        controls.isPressed = true;
        controls.startX = event.clientX;
        controls.startY = event.clientY;
        controls.pointerId = (event as any).pointerId ?? null;
        draggedSincePressRef.current = false;
        setIsDragging(false);
        dragVelocityRef.current.set(0, 0);

        if (controls.pointerId !== null && (e.currentTarget as any).setPointerCapture) {
          try { (e.currentTarget as any).setPointerCapture(controls.pointerId); } catch {}
        }

        document.body.style.cursor = 'grabbing';
      }}
      onPointerMove={(e) => {
        e.stopPropagation();
        const event = e as unknown as PointerEvent;
        const controls = mouseControlsRef.current;

        if (!controls.isPressed || !groupRef.current) return;

        if (controls.pointerId !== null && event.pointerId !== controls.pointerId) return;

        const deltaX = event.clientX - controls.startX;
        const deltaY = event.clientY - controls.startY;

        if (!isDragging) {
          const dist = Math.hypot(deltaX, deltaY);
          if (dist < DRAG_THRESHOLD) return;
          setIsDragging(true);
          draggedSincePressRef.current = true;
        }

        const sensitivity = 0.003;
        dragVelocityRef.current.x = THREE.MathUtils.lerp(
          dragVelocityRef.current.x,
          deltaY * sensitivity,
          0.6
        );
        dragVelocityRef.current.y = THREE.MathUtils.lerp(
          dragVelocityRef.current.y,
          deltaX * sensitivity,
          0.6
        );

        controls.startX = event.clientX;
        controls.startY = event.clientY;
      }}
      onPointerUp={(e) => {
        const event = e as unknown as PointerEvent;
        const controls = mouseControlsRef.current;

        if (event.pointerType === 'mouse' && event.button !== 0) return;

        if (controls.pointerId !== null && (e.currentTarget as any).releasePointerCapture) {
          try { (e.currentTarget as any).releasePointerCapture(controls.pointerId); } catch {}
        }

        controls.isPressed = false;
        controls.pointerId = null;
        setIsDragging(false);
        document.body.style.cursor = 'grab';
      }}
      onPointerLeave={() => {
        const controls = mouseControlsRef.current;
        if (controls.pointerId !== null && (groupRef.current as any)?.releasePointerCapture) {
          try { (groupRef.current as any).releasePointerCapture(controls.pointerId); } catch {}
        }
        controls.isPressed = false;
        controls.pointerId = null;
        setIsDragging(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh>
        <sphereGeometry args={[radius - 0.6, 32, 32]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {words.map((word: Skill, idx: number) => {
        const position = wordPositionsRef.current[idx];
        return (
          <Word
            key={word.id}
            position={[position.x, position.y, position.z]}
            id={word.id}
            text={word.name}
            isHovered={hoveredWord === word.id}
            onClick={() => word.projectLink && handleWordClick(word.projectLink)}
            onHover={handleWordHover}
            isDarkMode={isDarkMode}
          />
        );
      })}
    </group>
  );
};

export const Globe = () => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="h-full w-full" style={{ touchAction: 'none' }}>
      <Canvas 
        camera={{ position: [0, 0, 20], fov: 75 }}
        performance={{ min: 0.5 }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <WordSphere radius={11.3} words={skills} isDarkMode={isDarkMode} />
      </Canvas>
    </div>
  );
};

export default Globe;