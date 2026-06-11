import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, useGLTF, Text, Html } from "@react-three/drei";
import * as THREE from "three";
import "./FoodFactoryBuilding.scss";

// ==================== FACTORY BUILDING MODEL ====================
const FactoryBuilding: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const { scene } = useGLTF("/factory_model.glb");
  const modelRef = useRef<THREE.Group>(null);

  return (
    <group ref={modelRef} position={position} scale={[2.5, 2.5, 2.5]}>
      <primitive object={scene.clone()} />
    </group>
  );
};

// ==================== BUILDING LABELS WITH SVG TEXT ====================
const BuildingLabel: React.FC<{
  position: [number, number, number];
  text: string;
  color?: string;
  icon?: string;
  size?: number;
  description?: string;
}> = ({ position, text, color = "#00d4ff", icon = "", size = 0.8, description = "" }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      {/* Main Label Text */}
      <Text
        position={[0, 0, 0]}
        fontSize={size}
        color={color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#000000"
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {text}
      </Text>

      {/* Icon Text */}
      <Text position={[-text.length * size * 0.12, 0, 0.1]} fontSize={size * 1.2} color={color} anchorX="center" anchorY="middle">
        {icon}
      </Text>

      {/* Description text on hover */}
      {hovered && description && (
        <Text
          position={[0, -size * 1.5, 0]}
          fontSize={size * 0.5}
          color="#7fb3d5"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
          maxWidth={15}
        >
          {description}
        </Text>
      )}

      {/* Glowing background */}
      <mesh position={[0, 0, -0.1]} scale={[text.length * size * 1.15, size * 7.4, 0.01]}>
        <planeGeometry />
        <meshBasicMaterial color={color} transparent opacity={hovered ? 0.4 : 0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// ==================== ANIMATED LABEL MARKERS ====================
const LabelMarker: React.FC<{
  position: [number, number, number];
  color?: string;
}> = ({ position, color = "#00d4ff" }) => {
  const markerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (markerRef.current) {
      markerRef.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 2) * 0.3;
      markerRef.current.rotation.y = clock.getElapsedTime();
    }
  });

  return (
    <group>
      {/* Vertical beam */}
      <mesh position={[position[0], position[1] - 1, position[2]]}>
        <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>

      {/* Floating marker */}
      <mesh ref={markerRef} position={position}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
      </mesh>

      {/* Ring effect */}
      <mesh position={position} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.25, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

// ==================== DEPARTMENT STRUCTURE LABELS ====================
const DepartmentStructure: React.FC = () => {
  const departments = [
    {
      name: "Raw Material Receiving & Inspection",
      icon: "🚚",
      position: [-30, 12, -10] as [number, number, number],
      color: "#ff9900",
      description: "Ingredient unloading, quality check, sampling",
    },
    {
      name: "Raw Material Storage",
      icon: "📦",
      position: [-20, 10, -15] as [number, number, number],
      color: "#ff6600",
      description: "Dry + Cold Store for flour, sugar, oils, packaging",
    },
    {
      name: "Processing / Production Line",
      icon: "⚙️",
      position: [0, 12, 0] as [number, number, number],
      color: "#00d4ff",
      description: "Mixing, forming, cooking/baking, cooling",
    },
    {
      name: "Quality Control Lab",
      icon: "🔬",
      position: [20, 10, -15] as [number, number, number],
      color: "#00ff88",
      description: "QC/QA testing, food safety, quality checks",
    },
    {
      name: "Packaging Section",
      icon: "📦",
      position: [15, 10, 10] as [number, number, number],
      color: "#ffcc00",
      description: "Primary + secondary packaging, wrapping, sealing",
    },
    {
      name: "Finished Goods Warehouse",
      icon: "🏭",
      position: [30, 10, 0] as [number, number, number],
      color: "#8b4513",
      description: "Storage for packed goods before dispatch",
    },
    {
      name: "Utilities Block",
      icon: "⚡",
      position: [-25, 8, 15] as [number, number, number],
      color: "#ff00ff",
      description: "Boiler, compressor, electrical room",
    },
    {
      name: "HVAC & Hygiene Zone",
      icon: "🌀",
      position: [10, 14, -20] as [number, number, number],
      color: "#6666ff",
      description: "AHU, clean air, hand wash, gowning room",
    },
  ];

  return (
    <group>
      {departments.map((dept, index) => (
        <React.Fragment key={index}>
          <LabelMarker position={dept.position} color={dept.color} />
          <BuildingLabel position={dept.position} text={dept.name} icon={dept.icon} color={dept.color} size={0.6} description={dept.description} />
        </React.Fragment>
      ))}
    </group>
  );
};

// ==================== FACILITY INFO PANEL ====================
const FacilityInfoPanel: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const facilities = [
    { name: "Total Area", value: "50,000 m²", icon: "📐" },
    { name: "Production Lines", value: "8 Lines", icon: "⚙️" },
    { name: "Daily Capacity", value: "250 Tons", icon: "⚖️" },
    { name: "Key Zones", value: "8 Areas", icon: "🗂️" },
    { name: "Employees", value: "450+", icon: "👷" },
    { name: "Operating Hours", value: "24/7", icon: "⏰" },
  ];

  return (
    <Html position={position} center>
      <div className="factory-info-panel">
        <div className="factory-info-header">
          <h3>🏭 Food Manufacturing Facility</h3>
        </div>
        <div className="factory-info-grid">
          {facilities.map((facility, index) => (
            <div key={index} className="factory-info-item">
              <span className="factory-info-icon">{facility.icon}</span>
              <div className="factory-info-details">
                <div className="factory-info-label">{facility.name}</div>
                <div className="factory-info-value">{facility.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Html>
  );
};

// ==================== PROCESS FLOW ARROWS ====================
const ProcessFlowArrow: React.FC<{
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
}> = ({ start, end, color = "#00d4ff" }) => {
  const arrowRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (arrowRef.current) {
      const opacity = 0.5 + Math.sin(clock.getElapsedTime() * 2) * 0.3;
      arrowRef.current.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.opacity = opacity;
        }
      });
    }
  });

  // Calculate direction and distance
  const direction = new THREE.Vector3(end[0] - start[0], end[1] - start[1], end[2] - start[2]);
  const distance = direction.length();
  direction.normalize();

  // Calculate midpoint
  const midpoint: [number, number, number] = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2, (start[2] + end[2]) / 2];

  // Calculate rotation
  const axis = new THREE.Vector3(0, 1, 0);
  const quaternion = new THREE.Quaternion();
  quaternion.setFromUnitVectors(axis, direction);
  const euler = new THREE.Euler().setFromQuaternion(quaternion);

  return (
    <group ref={arrowRef}>
      {/* Arrow shaft */}
      <mesh position={midpoint} rotation={[euler.x, euler.y, euler.z]}>
        <cylinderGeometry args={[0.05, 0.05, distance, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>

      {/* Arrow head */}
      <mesh position={end} rotation={[euler.x, euler.y, euler.z]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

// ==================== PROCESS FLOW VISUALIZATION ====================
const ProcessFlowVisualization: React.FC = () => {
  const flows = [
    // Raw Material Receiving -> Storage
    { start: [-30, 12, -10] as [number, number, number], end: [-20, 10, -15] as [number, number, number], color: "#ff9900" },
    // Storage -> Production Line
    { start: [-20, 10, -15] as [number, number, number], end: [0, 12, 0] as [number, number, number], color: "#00d4ff" },
    // Production -> QC Lab
    { start: [0, 12, 0] as [number, number, number], end: [20, 10, -15] as [number, number, number], color: "#00ff88" },
    // QC Lab -> Packaging
    { start: [20, 10, -15] as [number, number, number], end: [15, 10, 10] as [number, number, number], color: "#ffcc00" },
    // Packaging -> Finished Goods
    { start: [15, 10, 10] as [number, number, number], end: [30, 10, 0] as [number, number, number], color: "#8b4513" },
  ];

  return (
    <group>
      {flows.map((flow, index) => (
        <ProcessFlowArrow key={index} start={flow.start} end={flow.end} color={flow.color} />
      ))}
    </group>
  );
};

// ==================== CAMERA CONTROLLER ====================
const CameraController: React.FC<{ view: string }> = ({ view }) => {
  const { camera } = useThree();

  useEffect(() => {
    const duration = 1500;
    const startPos = camera.position.clone();
    let targetPos = new THREE.Vector3(0, 20, 40);

    switch (view) {
      case "overview":
        targetPos.set(100, 80, 60);
        break;
      case "front":
        targetPos.set(0, 15, 80);
        break;
      case "side":
        targetPos.set(50, 25, 0);
        break;
      case "top":
        targetPos.set(0, 80, 0);
        break;
      default:
        targetPos.set(0, 30, 60);
    }

    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      camera.position.lerpVectors(startPos, targetPos, eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }, [view, camera]);

  return null;
};

// ==================== MAIN COMPONENT ====================
const FoodFactoryBuilding: React.FC = () => {
  const [cameraView, setCameraView] = useState("overview");
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="factory-container">
      {/* Header */}
      <div className="factory-header">
        <h1 className="factory-title">🏭 Food Manufacturing Facility</h1>
        <p className="factory-subtitle">Digital Building Structure & Layout</p>
      </div>

      {/* Control Panel */}
      <div className="factory-control-panel">
        <h2>🎮 View Controls</h2>

        <div className="factory-control-section">
          <h3>Camera Views</h3>
          <div className="factory-button-group">
            <button className={cameraView === "overview" ? "factory-active" : ""} onClick={() => setCameraView("overview")}>
              🌐 Overview
            </button>
            <button className={cameraView === "front" ? "factory-active" : ""} onClick={() => setCameraView("front")}>
              🏢 Front View
            </button>
            <button className={cameraView === "side" ? "factory-active" : ""} onClick={() => setCameraView("side")}>
              📐 Side View
            </button>
            <button className={cameraView === "top" ? "factory-active" : ""} onClick={() => setCameraView("top")}>
              🔝 Top View
            </button>
          </div>
        </div>

        <div className="factory-control-section">
          <h3>Display Options</h3>
          <button className={showInfo ? "factory-active" : ""} onClick={() => setShowInfo(!showInfo)}>
            {showInfo ? "ℹ️ Hide Info" : "ℹ️ Show Info"}
          </button>
        </div>

        <div className="factory-info-text">
          <p>🖱️ Drag to rotate</p>
          <p>🔍 Scroll to zoom</p>
        </div>
      </div>

      {/* 3D Scene */}
      <div className="factory-canvas-wrapper">
        <Canvas shadows>
          <CameraController view={cameraView} />
          <PerspectiveCamera makeDefault position={[0, 30, 60]} fov={60} />
          <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} minDistance={20} maxDistance={450} maxPolarAngle={Math.PI / 2} />

          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[20, 30, 20]} intensity={1.2} castShadow />
          <directionalLight position={[-20, 20, -20]} intensity={0.6} />
          <pointLight position={[0, 15, 0]} intensity={0.8} color="#ffffff" />
          <hemisphereLight intensity={0.4} groundColor="#444444" />

          {/* Environment */}
          <Environment preset="city" />

          {/* Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
            <planeGeometry args={[800, 800]} />
            <meshStandardMaterial color="#2c3e50" metalness={0.1} roughness={0.9} />
          </mesh>

          {/* Grid */}
          <gridHelper args={[800, 150, "#3498db", "#34495e"]} position={[0, 0, 0]} />

          {/* Factory Building Model */}
          <FactoryBuilding position={[0, 0, 0]} />

          {/* Facility Info Panel */}
          {showInfo && <FacilityInfoPanel position={[-50, 30, 0]} />}

          {/* Main Building Title */}
          <Text position={[0, 20, -25]} fontSize={3} color="#00d4ff" anchorX="center" outlineWidth={0.05} outlineColor="#000000">
            FOOD MANUFACTURING PLANT
          </Text>
        </Canvas>
      </div>
    </div>
  );
};

export default FoodFactoryBuilding;
