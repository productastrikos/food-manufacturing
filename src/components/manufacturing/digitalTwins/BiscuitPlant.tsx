import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import "./BiscuitPlant.scss";

// Types
interface Stage {
  id: number;
  name: string;
  color: number;
  equipment: string;
  specs: string;
  capacity: string;
  x: number;
  group?: THREE.Group;
  mesh?: THREE.Mesh;
}

interface AnimatedPart {
  mesh: THREE.Object3D;
  type: string;
  axis?: string;
}

// Stage data with ACCURATE biscuit production specifications
// Based on industrial manufacturing process standards
const stagesData: Stage[] = [
  {
    id: 1,
    name: "Raw Material Reception & Storage",
    color: 0xffa500,
    equipment: "Silos & Warehouse Storage",
    specs: "Quality check (moisture, ash content, microbiology), temperature & humidity monitoring",
    capacity: "500 tons storage",
    x: -70,
  },
  {
    id: 2,
    name: "Ingredient Preparation & Sieving",
    color: 0xffd93d,
    equipment: "Vibrating Sieve & Aspiration System",
    specs: "Flour sieving, foreign particle removal, metal detection, transfer to weigh hoppers",
    capacity: "2000 kg/hour",
    x: -60,
  },
  {
    id: 3,
    name: "Dough Mixing",
    color: 0xff6b35,
    equipment: "Planetary/Continuous Mixer",
    specs: "Batch formulation, dough temperature monitoring, moisture & viscosity check, pH measurement",
    capacity: "1500 kg/batch",
    x: -48,
  },
  {
    id: 4,
    name: "Dough Resting/Conditioning",
    color: 0x6bcb77,
    equipment: "Resting Bins & Conveyors",
    specs: "Time-temperature controlled rest, humidity control, intermediate dough property check",
    capacity: "1200 kg/hour",
    x: -36,
  },
  {
    id: 5,
    name: "Forming",
    color: 0x4d96ff,
    equipment: "Rotary Moulder/Laminator",
    specs: "Dough sheeting, lamination, cutting/stamping, docker pin perforation, scrap recycle",
    capacity: "800 pieces/min",
    x: -20,
  },
  {
    id: 6,
    name: "Baking",
    color: 0xff4500,
    equipment: "Multi-Zone Tunnel Oven",
    specs: "5-7 zones, temperature control (160-240°C), band speed sync, IR monitoring",
    capacity: "700 kg/hour",
    x: 10,
  },
  {
    id: 7,
    name: "Cooling",
    color: 0x00d4ff,
    equipment: "Forced-Air Cooling Tunnel",
    specs: "Target exit <35°C, moisture equilibration, ambient or forced-air cooling",
    capacity: "750 kg/hour",
    x: 40,
  },
  {
    id: 8,
    name: "Sandwich/Cream Filling",
    color: 0xff00ff,
    equipment: "Cream Depositor & Assembly",
    specs: "Cream preparation, weight/coverage control, vision inspection for alignment",
    capacity: "600 pieces/min",
    x: 60,
  },
  {
    id: 9,
    name: "In-line Quality Checks",
    color: 0x9d84b7,
    equipment: "Vision & Inspection Systems",
    specs: "Weight, colour, aW, dimensions, breakage detection, metal detection, X-ray",
    capacity: "850 pieces/min",
    x: 75,
  },
  {
    id: 10,
    name: "Primary Packaging",
    color: 0x2d6a4f,
    equipment: "Flow-Wrap Machines",
    specs: "Seal control, print verification (date/batch), leak detection, reject/divert",
    capacity: "80 packs/min",
    x: 88,
  },
  {
    id: 11,
    name: "Secondary Packaging",
    color: 0x8ac926,
    equipment: "Case Packing System",
    specs: "Carton sealing, weight verification, label application (SKU, batch, MRP)",
    capacity: "600 kg/hour",
    x: 100,
  },
  {
    id: 12,
    name: "Palletization & Warehousing",
    color: 0x7b2d26,
    equipment: "Automated Palletizer",
    specs: "Pallet build, stretch wrapping, SSCC/barcode labeling, lot traceability",
    capacity: "120 pallets/hour",
    x: 112,
  },
];

const BiscuitPlant: React.FC = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const stagesRef = useRef<Stage[]>([]);
  const animatedPartsRef = useRef<AnimatedPart[]>([]);
  const conveyorBeltsRef = useRef<Array<{ mesh: THREE.Mesh; length: number }>>([]);
  const raycasterRef = useRef<THREE.Raycaster>(new THREE.Raycaster());
  const mouseRef = useRef<THREE.Vector2>(new THREE.Vector2());

  // Animation state refs (for access in animation loop)
  const isPlayingRef = useRef(false);
  const speedRef = useRef(1);
  const productionProgressRef = useRef(0);
  const biscuitMeshesRef = useRef<THREE.Object3D[]>([]);
  const flowingBiscuitsRef = useRef<THREE.Object3D[]>([]); // Multiple biscuits flowing on conveyor
  const selectedStageRef = useRef(1);
  const hoveredMachineRef = useRef<number | null>(null);

  const [selectedStage, setSelectedStage] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoFollow, setAutoFollow] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [productionProgress, setProductionProgress] = useState(0);
  const [currentStageProgress, setCurrentStageProgress] = useState(0); // 0-100% for current stage
  const [cameraView, setCameraView] = useState<"aerial" | "side" | "oven">("aerial");
  const [thermalView, setThermalView] = useState(false);
  const [hoveredMachine, setHoveredMachine] = useState<number | null>(null);
  const [clickedMachine, setClickedMachine] = useState<Stage | null>(null);

  // Helper: Create stainless steel material
  const createStainlessSteelMaterial = (scene: THREE.Scene, roughness = 0.15): THREE.MeshStandardMaterial => {
    const material = new THREE.MeshStandardMaterial({
      color: 0xd4d4d4,
      metalness: 1.0,
      roughness: roughness,
      envMapIntensity: 1.5,
    });
    return material;
  };

  // Helper: Create support legs
  const createSupportLegs = (parent: THREE.Group, height: number, width: number, depth: number): void => {
    const legGeo = new THREE.BoxGeometry(0.3, height, 0.3);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.7, roughness: 0.4 });

    const positions = [
      { x: -width / 2 + 0.5, z: -depth / 2 + 0.5 },
      { x: width / 2 - 0.5, z: -depth / 2 + 0.5 },
      { x: -width / 2 + 0.5, z: depth / 2 - 0.5 },
      { x: width / 2 - 0.5, z: depth / 2 - 0.5 },
    ];

    positions.forEach((pos) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(pos.x, height / 2, pos.z);
      leg.castShadow = true;
      parent.add(leg);
    });
  };

  // Helper: Create conveyor belt
  const createConveyorBelt = (length: number, width: number, height: number): THREE.Group => {
    const group = new THREE.Group();

    // Belt surface
    const beltGeo = new THREE.BoxGeometry(length, 0.1, width);
    const beltMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
    const belt = new THREE.Mesh(beltGeo, beltMat);
    belt.position.y = height;
    belt.castShadow = true;
    group.add(belt);

    // Rollers
    const rollerGeo = new THREE.CylinderGeometry(0.15, 0.15, width, 12);
    const rollerMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.6 });

    for (let i = 0; i < 5; i++) {
      const roller = new THREE.Mesh(rollerGeo, rollerMat);
      roller.position.set(-length / 2 + (i * length) / 4, height - 0.2, 0);
      roller.rotation.z = Math.PI / 2;
      group.add(roller);
      animatedPartsRef.current.push({ mesh: roller, type: "roller" });
    }

    // Frame
    const frameGeo = new THREE.BoxGeometry(length, 0.2, 0.1);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.7 });

    [-width / 2 - 0.1, width / 2 + 0.1].forEach((z) => {
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(0, height - 0.3, z);
      group.add(frame);
    });

    conveyorBeltsRef.current.push({ mesh: belt, length });

    return group;
  };

  // Stage 1: Storage Silos
  const createStorageSilos = (parent: THREE.Group, color: number): THREE.Mesh => {
    const siloGroup = new THREE.Group();

    for (let i = 0; i < 4; i++) {
      const silo = new THREE.Group();
      const height = 10 + Math.random() * 2;

      // Main cylinder
      const cylinderGeo = new THREE.CylinderGeometry(1.5, 1.5, height, 16);
      const cylinderMat = new THREE.MeshStandardMaterial({ color, metalness: 0.7, roughness: 0.3 });
      const cylinder = new THREE.Mesh(cylinderGeo, cylinderMat);
      cylinder.position.y = height / 2;
      cylinder.castShadow = true;
      silo.add(cylinder);

      // Conical top
      const coneGeo = new THREE.ConeGeometry(1.5, 2, 16);
      const cone = new THREE.Mesh(coneGeo, cylinderMat);
      cone.position.y = height + 1;
      silo.add(cone);

      // Inlet chute
      const chuteGeo = new THREE.CylinderGeometry(0.3, 0.4, 1, 8);
      const chuteMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.6 });
      const chute = new THREE.Mesh(chuteGeo, chuteMat);
      chute.position.y = height + 2.5;
      silo.add(chute);

      // Ladder rungs
      for (let j = 1; j < height; j += 0.8) {
        const rungGeo = new THREE.BoxGeometry(0.5, 0.05, 0.05);
        const rungMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.8 });
        const rung = new THREE.Mesh(rungGeo, rungMat);
        rung.position.set(1.5, j, 0);
        silo.add(rung);
      }

      // Bottom outlet
      const outletGeo = new THREE.CylinderGeometry(0.2, 0.3, 0.8, 8);
      const outlet = new THREE.Mesh(outletGeo, chuteMat);
      outlet.position.y = -0.4;
      silo.add(outlet);

      silo.position.x = (i - 1.5) * 3.5;
      siloGroup.add(silo);
    }

    parent.add(siloGroup);
    return siloGroup.children[0].children[0] as THREE.Mesh;
  };

  // Stage 2: Vibrating Screens
  const createVibratingScreens = (parent: THREE.Group, color: number): THREE.Mesh => {
    const screenGroup = new THREE.Group();

    createSupportLegs(screenGroup, 3, 6, 4);

    for (let i = 0; i < 3; i++) {
      const level = new THREE.Group();

      const frameGeo = new THREE.BoxGeometry(6, 0.2, 4);
      const frameMat = new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.castShadow = true;
      level.add(frame);

      const meshGeo = new THREE.PlaneGeometry(5.5, 3.5);
      const meshMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.5, wireframe: true });
      const mesh = new THREE.Mesh(meshGeo, meshMat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.1;
      level.add(mesh);

      level.position.y = 3.5 + i * 2;
      screenGroup.add(level);
      animatedPartsRef.current.push({ mesh: level, type: "vibrator", axis: "y" });
    }

    const motorGeo = new THREE.BoxGeometry(1, 1.2, 0.8);
    const motorMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.7 });
    const motor = new THREE.Mesh(motorGeo, motorMat);
    motor.position.set(3.5, 5, 0);
    motor.castShadow = true;
    screenGroup.add(motor);

    parent.add(screenGroup);
    return screenGroup.children[1] as THREE.Mesh;
  };

  // Stage 3: Dough Mixer
  const createDoughMixer = (parent: THREE.Group, color: number): THREE.Mesh => {
    const mixerGroup = new THREE.Group();

    const bowlGeo = new THREE.CylinderGeometry(1.8, 1.2, 3, 24);
    const bowlMat = new THREE.MeshStandardMaterial({ color, metalness: 0.8, roughness: 0.2 });
    const bowl = new THREE.Mesh(bowlGeo, bowlMat);
    bowl.position.y = 2;
    bowl.castShadow = true;
    mixerGroup.add(bowl);

    const bladeGroup = new THREE.Group();
    const bladeGeo = new THREE.TorusGeometry(0.8, 0.1, 8, 16, Math.PI * 1.5);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.9 });
    const blade1 = new THREE.Mesh(bladeGeo, bladeMat);
    blade1.rotation.x = Math.PI / 2;
    bladeGroup.add(blade1);

    const blade2 = new THREE.Mesh(bladeGeo, bladeMat);
    blade2.rotation.x = Math.PI / 2;
    blade2.rotation.z = Math.PI;
    bladeGroup.add(blade2);

    bladeGroup.position.y = 2;
    mixerGroup.add(bladeGroup);
    animatedPartsRef.current.push({ mesh: bladeGroup, type: "mixer" });

    const armGeo = new THREE.CylinderGeometry(0.15, 0.15, 4, 12);
    const armMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.8 });
    const arm = new THREE.Mesh(armGeo, armMat);
    arm.position.y = 4;
    mixerGroup.add(arm);

    const motorGeo = new THREE.BoxGeometry(1.5, 1, 1.5);
    const motorMat = new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.7 });
    const motor = new THREE.Mesh(motorGeo, motorMat);
    motor.position.y = 6.5;
    motor.castShadow = true;
    mixerGroup.add(motor);

    createSupportLegs(mixerGroup, 1, 3, 3);

    parent.add(mixerGroup);
    return bowl;
  };

  // Stage 4: Resting Conveyor
  const createRestingConveyor = (parent: THREE.Group, color: number): THREE.Mesh => {
    const conveyorGroup = new THREE.Group();

    const hopperGeo = new THREE.CylinderGeometry(1.5, 1, 2, 8);
    const hopperMat = new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
    const hopper = new THREE.Mesh(hopperGeo, hopperMat);
    hopper.position.set(-2, 4, 0);
    hopper.castShadow = true;
    conveyorGroup.add(hopper);

    const belt = createConveyorBelt(8, 2, 2);
    conveyorGroup.add(belt);

    parent.add(conveyorGroup);
    return hopper;
  };

  // Stage 5: Rotary Moulder (Enhanced with pattern cavities)
  const createRotaryMoulder = (parent: THREE.Group, color: number): THREE.Mesh => {
    const moulderGroup = new THREE.Group();

    // Main cutting drum with pattern cavities
    const rollerGeo = new THREE.CylinderGeometry(1, 1, 2.5, 32);
    const rollerMat = new THREE.MeshStandardMaterial({ color, metalness: 0.7, roughness: 0.3 });
    const roller = new THREE.Mesh(rollerGeo, rollerMat);
    roller.rotation.z = Math.PI / 2;
    roller.position.y = 4;
    roller.castShadow = true;
    moulderGroup.add(roller);
    animatedPartsRef.current.push({ mesh: roller, type: "roller" });

    // Add pattern cavities on the drum surface
    const cavityMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.6, roughness: 0.5 });
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      for (let j = 0; j < 3; j++) {
        const cavityGeo = new THREE.CylinderGeometry(0.15, 0.12, 0.15, 16);
        const cavity = new THREE.Mesh(cavityGeo, cavityMat);
        const radius = 1.05;
        cavity.position.set(Math.cos(angle) * radius, 4 + (j - 1) * 0.8, Math.sin(angle) * radius);
        cavity.rotation.x = angle;
        cavity.castShadow = true;
        moulderGroup.add(cavity);
      }
    }

    // Feed roller
    const feedRollerGeo = new THREE.CylinderGeometry(0.6, 0.6, 2.5, 24);
    const feedRoller = new THREE.Mesh(feedRollerGeo, rollerMat);
    feedRoller.rotation.z = Math.PI / 2;
    feedRoller.position.y = 6;
    moulderGroup.add(feedRoller);
    animatedPartsRef.current.push({ mesh: feedRoller, type: "roller" });

    // Dough hopper above
    const hopperGeo = new THREE.CylinderGeometry(0.8, 1.2, 1.5, 8);
    const hopperMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.5, roughness: 0.4 });
    const hopper = new THREE.Mesh(hopperGeo, hopperMat);
    hopper.position.y = 7.5;
    hopper.castShadow = true;
    moulderGroup.add(hopper);

    createSupportLegs(moulderGroup, 2, 5, 3);

    parent.add(moulderGroup);
    return roller;
  };

  // Stage 6: Tunnel Oven
  const createTunnelOven = (parent: THREE.Group, color: number): THREE.Mesh => {
    const ovenGroup = new THREE.Group();

    const chamberGeo = new THREE.BoxGeometry(20, 2.5, 3);
    const chamberMat = new THREE.MeshStandardMaterial({
      color,
      metalness: 0.4,
      roughness: 0.6,
      emissive: color,
      emissiveIntensity: 0.2,
    });
    const chamber = new THREE.Mesh(chamberGeo, chamberMat);
    chamber.position.y = 3;
    chamber.castShadow = true;
    ovenGroup.add(chamber);

    // Burner units
    const burnerGeo = new THREE.BoxGeometry(2, 0.5, 0.8);
    const burnerMat = new THREE.MeshStandardMaterial({
      color: 0xff4400,
      metalness: 0.3,
      emissive: 0xff4400,
      emissiveIntensity: 0.5,
    });

    for (let i = 0; i < 7; i++) {
      const burner = new THREE.Mesh(burnerGeo, burnerMat);
      burner.position.set(-9 + i * 3, 4.5, 0);
      ovenGroup.add(burner);

      const glowLight = new THREE.PointLight(0xff6600, 0.5, 3);
      glowLight.position.set(-9 + i * 3, 4.5, 0);
      ovenGroup.add(glowLight);
    }

    const conveyorBelt = createConveyorBelt(20, 1.5, 1.5);
    ovenGroup.add(conveyorBelt);

    createSupportLegs(ovenGroup, 1.5, 21, 4);

    parent.add(ovenGroup);
    return chamber;
  };

  // Stage 7: Cooling Tunnel
  const createCoolingTunnel = (parent: THREE.Group, color: number): THREE.Mesh => {
    const coolingGroup = new THREE.Group();

    const housingGeo = new THREE.BoxGeometry(15, 2.5, 3);
    const housingMat = new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
    const housing = new THREE.Mesh(housingGeo, housingMat);
    housing.position.y = 3;
    housing.castShadow = true;
    coolingGroup.add(housing);

    // Fans
    for (let i = 0; i < 6; i++) {
      const fanGroup = new THREE.Group();

      const fanHousingGeo = new THREE.CylinderGeometry(0.8, 0.8, 0.5, 16);
      const fanHousingMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.7 });
      const fanHousing = new THREE.Mesh(fanHousingGeo, fanHousingMat);
      fanGroup.add(fanHousing);

      const bladeGeo = new THREE.BoxGeometry(1.4, 0.05, 0.2);
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8 });

      for (let j = 0; j < 4; j++) {
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.rotation.y = (j * Math.PI) / 2;
        fanGroup.add(blade);
      }

      fanGroup.position.set(-6 + i * 2.5, 4.3, 0);
      fanGroup.rotation.x = Math.PI / 2;
      coolingGroup.add(fanGroup);
      animatedPartsRef.current.push({ mesh: fanGroup, type: "fan" });
    }

    const conveyorBelt = createConveyorBelt(15, 2, 1.5);
    coolingGroup.add(conveyorBelt);

    createSupportLegs(coolingGroup, 1.5, 16, 4);

    parent.add(coolingGroup);
    return housing;
  };

  // Stage 8: Cream Depositor
  const createCreamDepositor = (parent: THREE.Group, color: number): THREE.Mesh => {
    const depositorGroup = new THREE.Group();

    const tankGeo = new THREE.CylinderGeometry(1.2, 1, 2, 16);
    const tankMat = new THREE.MeshStandardMaterial({ color, metalness: 0.8, roughness: 0.2 });
    const tank = new THREE.Mesh(tankGeo, tankMat);
    tank.position.y = 6;
    tank.castShadow = true;
    depositorGroup.add(tank);

    // Nozzles
    const nozzleGeo = new THREE.CylinderGeometry(0.1, 0.05, 0.8, 8);
    const nozzleMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.9 });

    for (let i = 0; i < 6; i++) {
      const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
      nozzle.position.set(-1.5 + i * 0.6, 3.5, 0);
      depositorGroup.add(nozzle);
      animatedPartsRef.current.push({ mesh: nozzle, type: "nozzle" });
    }

    const conveyor = createConveyorBelt(6, 2.5, 1);
    depositorGroup.add(conveyor);

    parent.add(depositorGroup);
    return tank;
  };

  // Stage 9: Quality Station
  const createQualityStation = (parent: THREE.Group, color: number): THREE.Mesh => {
    const qualityGroup = new THREE.Group();

    const platformGeo = new THREE.BoxGeometry(2, 0.3, 2);
    const platformMat = new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = 2;
    platform.castShadow = true;
    qualityGroup.add(platform);

    // Camera arm
    const armGeo = new THREE.BoxGeometry(0.2, 3, 0.2);
    const armMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.7 });
    const arm = new THREE.Mesh(armGeo, armMat);
    arm.position.set(2.5, 3.5, 0);
    arm.castShadow = true;
    qualityGroup.add(arm);

    const conveyor = createConveyorBelt(8, 2, 1.5);
    qualityGroup.add(conveyor);

    parent.add(qualityGroup);
    return platform;
  };

  // Stage 10: Flow Wrap
  const createFlowWrap = (parent: THREE.Group, color: number): THREE.Mesh => {
    const flowWrapGroup = new THREE.Group();

    const bodyGeo = new THREE.BoxGeometry(6, 3, 3);
    const bodyMat = new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 3;
    body.castShadow = true;
    flowWrapGroup.add(body);

    // Heat sealing jaws
    const jawGeo = new THREE.BoxGeometry(0.3, 0.8, 2);
    const jawMat = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      metalness: 0.5,
      emissive: 0xff3300,
      emissiveIntensity: 0.3,
    });

    const jaw1 = new THREE.Mesh(jawGeo, jawMat);
    jaw1.position.set(0, 3.5, 0);
    flowWrapGroup.add(jaw1);
    animatedPartsRef.current.push({ mesh: jaw1, type: "jaw", axis: "z" });

    createSupportLegs(flowWrapGroup, 1.5, 7, 4);

    parent.add(flowWrapGroup);
    return body;
  };

  // Stage 11: Case Packer
  const createCasePacker = (parent: THREE.Group, color: number): THREE.Mesh => {
    const packerGroup = new THREE.Group();

    const frameGeo = new THREE.BoxGeometry(5, 5, 4);
    const frameMat = new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.4 });
    const frame = new THREE.Mesh(frameGeo, frameMat);
    frame.position.y = 3.5;
    frame.castShadow = true;
    packerGroup.add(frame);

    // Robotic pusher arm
    const arm1Geo = new THREE.BoxGeometry(3, 0.3, 0.3);
    const armMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.8 });
    const arm1 = new THREE.Mesh(arm1Geo, armMat);
    arm1.position.set(0, 4, 0);
    arm1.castShadow = true;
    packerGroup.add(arm1);
    animatedPartsRef.current.push({ mesh: arm1, type: "pusher", axis: "x" });

    createSupportLegs(packerGroup, 1.5, 6, 5);

    parent.add(packerGroup);
    return frame;
  };

  // Stage 12: Palletizer
  const createPalletizer = (parent: THREE.Group, color: number): THREE.Mesh => {
    const palletizerGroup = new THREE.Group();

    const baseGeo = new THREE.CylinderGeometry(1, 1.2, 1.5, 16);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0.7, roughness: 0.4 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 1.75;
    base.castShadow = true;
    palletizerGroup.add(base);

    const turretGeo = new THREE.CylinderGeometry(0.8, 0.8, 0.8, 16);
    const turretMat = new THREE.MeshStandardMaterial({ color, metalness: 0.8, roughness: 0.3 });
    const turret = new THREE.Mesh(turretGeo, turretMat);
    turret.position.y = 3;
    turret.castShadow = true;
    palletizerGroup.add(turret);
    animatedPartsRef.current.push({ mesh: turret, type: "robotBase" });

    // Arm segments
    const arm1Geo = new THREE.BoxGeometry(0.4, 3, 0.4);
    const armMat = new THREE.MeshStandardMaterial({ color, metalness: 0.7, roughness: 0.3 });
    const arm1 = new THREE.Mesh(arm1Geo, armMat);
    arm1.position.set(0, 4.5, 0);
    arm1.castShadow = true;
    palletizerGroup.add(arm1);
    animatedPartsRef.current.push({ mesh: arm1, type: "robotArm1" });

    parent.add(palletizerGroup);
    return base;
  };

  // Create stage geometry
  const createStageGeometry = (data: Stage): Stage => {
    const group = new THREE.Group();
    let mainMesh: THREE.Mesh | undefined;

    switch (data.id) {
      case 1:
        mainMesh = createStorageSilos(group, data.color);
        break;
      case 2:
        mainMesh = createVibratingScreens(group, data.color);
        break;
      case 3:
        mainMesh = createDoughMixer(group, data.color);
        break;
      case 4:
        mainMesh = createRestingConveyor(group, data.color);
        break;
      case 5:
        mainMesh = createRotaryMoulder(group, data.color);
        break;
      case 6:
        mainMesh = createTunnelOven(group, data.color);
        break;
      case 7:
        mainMesh = createCoolingTunnel(group, data.color);
        break;
      case 8:
        mainMesh = createCreamDepositor(group, data.color);
        break;
      case 9:
        mainMesh = createQualityStation(group, data.color);
        break;
      case 10:
        mainMesh = createFlowWrap(group, data.color);
        break;
      case 11:
        mainMesh = createCasePacker(group, data.color);
        break;
      case 12:
        mainMesh = createPalletizer(group, data.color);
        break;
    }

    // Stage label
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 60px Arial";
      ctx.textAlign = "center";
      ctx.fillText(data.id.toString(), 128, 90);
    }

    const texture = new THREE.CanvasTexture(canvas);
    const labelGeometry = new THREE.PlaneGeometry(3, 1.5);
    const labelMaterial = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const label = new THREE.Mesh(labelGeometry, labelMaterial);
    label.position.set(0, 12, 0);
    label.visible = showLabels;
    group.add(label);

    group.position.x = data.x;
    group.position.z = 0;

    if (sceneRef.current) {
      const light = new THREE.PointLight(0xffffff, 0.8, 35);
      light.position.set(data.x, 18, 0);
      sceneRef.current.add(light);
    }

    return { ...data, group, mesh: mainMesh };
  };

  // Initialize scene
  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a1a);
    scene.fog = new THREE.Fog(0x1a1a1a, 200, 500);
    sceneRef.current = scene;

    // Camera - Wide aerial view to see entire production line
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 10000);
    camera.position.set(0, 80, 120); // Higher and further back for full view
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 20;
    controls.maxDistance = 200;
    controls.maxPolarAngle = Math.PI / 2.05;
    controlsRef.current = controls;

    // 🌍 ENHANCED INDUSTRIAL LIGHTING
    // Ambient light for overall scene illumination
    const ambientLight = new THREE.AmbientLight(0xf0f0f0, 0.5);
    scene.add(ambientLight);

    // Main directional light (simulating sun/skylight through transparent ceiling)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(0, 50, 30);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 4096;
    directionalLight.shadow.mapSize.height = 4096;
    directionalLight.shadow.camera.left = -100;
    directionalLight.shadow.camera.right = 100;
    directionalLight.shadow.camera.top = 100;
    directionalLight.shadow.camera.bottom = -100;
    scene.add(directionalLight);

    // Additional directional light for fill
    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight2.position.set(-30, 40, -30);
    scene.add(directionalLight2);

    // Overhead LED lights (point lights above production line)
    const ledPositions = [-60, -40, -20, 0, 20, 40, 60];
    ledPositions.forEach((xPos) => {
      const ledLight = new THREE.PointLight(0xffffff, 0.8, 50);
      ledLight.position.set(xPos, 25, 0);
      ledLight.castShadow = true;
      scene.add(ledLight);

      // Visual LED fixture
      const ledGeo = new THREE.CylinderGeometry(0.3, 0.5, 0.8, 8);
      const ledMat = new THREE.MeshStandardMaterial({
        color: 0xe0e0e0,
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0xffffcc,
        emissiveIntensity: 0.3,
      });
      const ledMesh = new THREE.Mesh(ledGeo, ledMat);
      ledMesh.position.set(xPos, 24, 0);
      ledMesh.rotation.x = Math.PI;
      scene.add(ledMesh);
    });

    // 🏭 INDUSTRIAL STAINLESS-STEEL FLOOR with anti-slip texture (EXPANDED)
    const groundGeometry = new THREE.PlaneGeometry(300, 120);

    // Create procedural anti-slip texture
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d")!;

    // Base color - light grey
    ctx.fillStyle = "#d0d0d0";
    ctx.fillRect(0, 0, 512, 512);

    // Anti-slip diamond pattern
    ctx.strokeStyle = "#b0b0b0";
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 20) {
      for (let y = 0; y < 512; y += 20) {
        ctx.beginPath();
        ctx.moveTo(x + 10, y);
        ctx.lineTo(x + 20, y + 10);
        ctx.lineTo(x + 10, y + 20);
        ctx.lineTo(x, y + 10);
        ctx.closePath();
        ctx.stroke();
      }
    }

    const floorTexture = new THREE.CanvasTexture(canvas);
    floorTexture.wrapS = THREE.RepeatWrapping;
    floorTexture.wrapT = THREE.RepeatWrapping;
    floorTexture.repeat.set(30, 12);

    const groundMaterial = new THREE.MeshStandardMaterial({
      map: floorTexture,
      color: 0xd5d5d5,
      metalness: 0.6,
      roughness: 0.4,
    });

    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // 🏗️ TRANSPARENT CEILING STRUCTURE (EXPANDED)
    const ceilingGeo = new THREE.PlaneGeometry(300, 120);
    const ceilingMat = new THREE.MeshPhysicalMaterial({
      color: 0xccddff,
      transparent: true,
      opacity: 0.15,
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.9,
    });
    const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceiling.position.y = 30;
    ceiling.rotation.x = Math.PI / 2;
    scene.add(ceiling);

    // Steel support beams for ceiling
    const beamGeo = new THREE.BoxGeometry(1, 30, 1);
    const beamMat = new THREE.MeshStandardMaterial({
      color: 0x888888,
      metalness: 0.9,
      roughness: 0.2,
    });

    const beamPositions = [-80, -40, 0, 40, 80];
    beamPositions.forEach((xPos) => {
      [-30, 30].forEach((zPos) => {
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.position.set(xPos, 15, zPos);
        beam.castShadow = true;
        scene.add(beam);
      });
    });

    // 🎛️ SIDE CONTROL PANELS with indicators
    const createControlPanel = (xPos: number, zPos: number) => {
      const panelGroup = new THREE.Group();

      // Main panel body
      const panelGeo = new THREE.BoxGeometry(4, 6, 0.3);
      const panelMat = new THREE.MeshStandardMaterial({
        color: 0x2c3e50,
        metalness: 0.8,
        roughness: 0.3,
      });
      const panel = new THREE.Mesh(panelGeo, panelMat);
      panel.castShadow = true;
      panelGroup.add(panel);

      // Screen display
      const screenGeo = new THREE.PlaneGeometry(3, 2);
      const screenMat = new THREE.MeshStandardMaterial({
        color: 0x1a472a,
        emissive: 0x00ff00,
        emissiveIntensity: 0.3,
      });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.set(0, 1.5, 0.16);
      panelGroup.add(screen);

      // Indicator lights (temperature, speed, status)
      const indicatorColors = [0xff0000, 0xff8800, 0x00ff00, 0x0088ff];
      indicatorColors.forEach((color, i) => {
        const indGeo = new THREE.CircleGeometry(0.15, 16);
        const indMat = new THREE.MeshStandardMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0.5,
        });
        const indicator = new THREE.Mesh(indGeo, indMat);
        indicator.position.set(-1.2 + i * 0.8, -1, 0.16);
        panelGroup.add(indicator);
      });

      // Buttons
      for (let i = 0; i < 6; i++) {
        const btnGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.1, 16);
        const btnMat = new THREE.MeshStandardMaterial({
          color: 0x555555,
          metalness: 0.9,
          roughness: 0.1,
        });
        const button = new THREE.Mesh(btnGeo, btnMat);
        button.position.set(-1 + (i % 3) * 1, -2.2 - Math.floor(i / 3) * 0.6, 0.2);
        button.rotation.x = Math.PI / 2;
        panelGroup.add(button);
      }

      panelGroup.position.set(xPos, 6, zPos);
      panelGroup.rotation.y = zPos > 0 ? -Math.PI / 2 : Math.PI / 2;
      scene.add(panelGroup);
    };

    // Add control panels on both sides
    createControlPanel(-70, 45);
    createControlPanel(0, 45);
    createControlPanel(70, 45);
    createControlPanel(-70, -45);
    createControlPanel(0, -45);
    createControlPanel(70, -45);

    // Create stages
    const stages = stagesData.map((data) => createStageGeometry(data));
    stagesRef.current = stages;
    stages.forEach((stage) => {
      if (stage.group) scene.add(stage.group);
    });

    // � CONVEYOR BELTS CONNECTING ALL EQUIPMENT
    const createConveyorBelt = (startX: number, endX: number, y: number = 1, z: number = 0, color: number = 0xd2691e) => {
      const length = Math.abs(endX - startX);
      const centerX = (startX + endX) / 2;

      const beltGroup = new THREE.Group();

      // Belt surface (moving platform)
      const beltGeo = new THREE.BoxGeometry(length, 0.15, 1.5);
      const beltMat = new THREE.MeshStandardMaterial({
        color: color, // Chocolate brown / orange
        roughness: 0.7,
        metalness: 0.2,
      });
      const belt = new THREE.Mesh(beltGeo, beltMat);
      belt.position.set(centerX, y, z);
      belt.castShadow = true;
      belt.receiveShadow = true;
      beltGroup.add(belt);

      // Belt frame (metal structure)
      const frameGeo = new THREE.BoxGeometry(length + 0.2, 0.3, 1.8);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x555555,
        metalness: 0.8,
        roughness: 0.3,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(centerX, y - 0.22, z);
      frame.castShadow = true;
      beltGroup.add(frame);

      // Support legs
      const legGeo = new THREE.BoxGeometry(0.15, y, 0.15);
      const legMat = new THREE.MeshStandardMaterial({
        color: 0x444444,
        metalness: 0.7,
        roughness: 0.4,
      });

      const legPositions = [startX + 1, centerX, endX - 1];
      legPositions.forEach((legX) => {
        [-0.7, 0.7].forEach((legZ) => {
          const leg = new THREE.Mesh(legGeo, legMat);
          leg.position.set(legX, y / 2, z + legZ);
          leg.castShadow = true;
          beltGroup.add(leg);
        });
      });

      scene.add(beltGroup);
      conveyorBeltsRef.current.push({ mesh: belt, length });

      return beltGroup;
    };

    // Connect stages with conveyor belts (following production flow)
    for (let i = 0; i < stagesData.length - 1; i++) {
      const startStage = stagesData[i];
      const endStage = stagesData[i + 1];

      // Main production line conveyors - extend to all 14 stages
      if (i < 13) {
        createConveyorBelt(startStage.x + 3, endStage.x - 3, 3, 0, 0xcd853f); // Sandy brown
      }
    }

    // Special elevated conveyor for scrap return system (stage 7 back to stage 2)
    createConveyorBelt(stagesData[6].x, stagesData[1].x, 8, -5, 0x8b4513); // Brown - elevated return

    // Side conveyors for cooling (multi-tier serpentine)
    createConveyorBelt(stagesData[10].x - 5, stagesData[10].x + 5, 6, 8, 0x87ceeb); // Light blue - tier 1
    createConveyorBelt(stagesData[10].x + 5, stagesData[10].x - 5, 9, 8, 0x87ceeb); // Light blue - tier 2
    createConveyorBelt(stagesData[10].x - 5, stagesData[10].x + 5, 12, 8, 0x87ceeb); // Light blue - tier 3

    // Packing and storage conveyors (stages 10-12)
    createConveyorBelt(stagesData[9].x + 3, stagesData[11].x - 3, 3, 0, 0xcd853f); // Main line to palletizing

    // �👷 FACTORY WORKERS (inspired by reference image)
    const createWorker = (x: number, z: number, rotation: number = 0) => {
      const workerGroup = new THREE.Group();

      // Body (blue uniform)
      const bodyGeo = new THREE.CylinderGeometry(0.4, 0.5, 1.8, 8);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x4169e1, // Royal blue
        roughness: 0.7,
        metalness: 0.1,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 1.8;
      body.castShadow = true;
      workerGroup.add(body);

      // Head (skin tone)
      const headGeo = new THREE.SphereGeometry(0.35, 8, 8);
      const headMat = new THREE.MeshStandardMaterial({
        color: 0xffdbac,
        roughness: 0.8,
      });
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.y = 3.2;
      head.castShadow = true;
      workerGroup.add(head);

      // Hard hat (yellow/white)
      const hatGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.3, 8);
      const hatMat = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        roughness: 0.3,
        metalness: 0.5,
      });
      const hat = new THREE.Mesh(hatGeo, hatMat);
      hat.position.y = 3.6;
      hat.castShadow = true;
      workerGroup.add(hat);

      // Arms
      const armGeo = new THREE.CylinderGeometry(0.15, 0.15, 1, 6);
      const armMat = new THREE.MeshStandardMaterial({
        color: 0x4169e1,
        roughness: 0.7,
      });

      const leftArm = new THREE.Mesh(armGeo, armMat);
      leftArm.position.set(-0.6, 2, 0);
      leftArm.rotation.z = 0.3;
      leftArm.castShadow = true;
      workerGroup.add(leftArm);

      const rightArm = new THREE.Mesh(armGeo, armMat);
      rightArm.position.set(0.6, 2, 0);
      rightArm.rotation.z = -0.3;
      rightArm.castShadow = true;
      workerGroup.add(rightArm);

      // Legs
      const legGeo = new THREE.CylinderGeometry(0.18, 0.15, 1.2, 6);
      const legMat = new THREE.MeshStandardMaterial({
        color: 0x2c3e50,
        roughness: 0.8,
      });

      const leftLeg = new THREE.Mesh(legGeo, legMat);
      leftLeg.position.set(-0.25, 0.6, 0);
      leftLeg.castShadow = true;
      workerGroup.add(leftLeg);

      const rightLeg = new THREE.Mesh(legGeo, legMat);
      rightLeg.position.set(0.25, 0.6, 0);
      rightLeg.castShadow = true;
      workerGroup.add(rightLeg);

      workerGroup.position.set(x, 0, z);
      workerGroup.rotation.y = rotation;
      scene.add(workerGroup);

      return workerGroup;
    };

    // Position workers at key stations
    const workers = [];
    workers.push(createWorker(-55, -8, Math.PI / 4)); // Raw material station
    workers.push(createWorker(-35, 8, -Math.PI / 6)); // Sieving inspection
    workers.push(createWorker(-25, -10, Math.PI / 3)); // Mixer operator
    workers.push(createWorker(-5, 10, 0)); // Moulder supervisor
    workers.push(createWorker(5, -12, Math.PI / 2)); // Oven monitor
    workers.push(createWorker(15, 8, -Math.PI / 4)); // Cooling inspector
    workers.push(createWorker(30, -10, Math.PI / 6)); // Quality check
    workers.push(createWorker(45, 12, 0)); // Packaging operator
    workers.push(createWorker(60, -8, Math.PI / 3)); // Final inspection

    // 🤖 INDUSTRIAL ROBOTS (yellow robotic arms)
    const createRobot = (x: number, z: number) => {
      const robotGroup = new THREE.Group();

      // Base platform
      const baseGeo = new THREE.CylinderGeometry(1, 1.2, 0.5, 8);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x2c3e50,
        metalness: 0.8,
        roughness: 0.3,
      });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = 0.25;
      base.castShadow = true;
      robotGroup.add(base);

      // Yellow robotic arm segments
      const armMat = new THREE.MeshStandardMaterial({
        color: 0xffa500, // Orange-yellow
        metalness: 0.7,
        roughness: 0.2,
      });

      // Lower arm
      const lowerArmGeo = new THREE.CylinderGeometry(0.3, 0.35, 2, 8);
      const lowerArm = new THREE.Mesh(lowerArmGeo, armMat);
      lowerArm.position.y = 1.5;
      lowerArm.castShadow = true;
      robotGroup.add(lowerArm);

      // Joint sphere
      const jointGeo = new THREE.SphereGeometry(0.4, 8, 8);
      const joint = new THREE.Mesh(jointGeo, armMat);
      joint.position.y = 2.5;
      joint.castShadow = true;
      robotGroup.add(joint);

      // Upper arm
      const upperArmGeo = new THREE.CylinderGeometry(0.25, 0.3, 1.5, 8);
      const upperArm = new THREE.Mesh(upperArmGeo, armMat);
      upperArm.position.set(0.5, 3.5, 0);
      upperArm.rotation.z = Math.PI / 6;
      upperArm.castShadow = true;
      robotGroup.add(upperArm);

      // End effector (gripper)
      const gripperGeo = new THREE.BoxGeometry(0.4, 0.3, 0.3);
      const gripper = new THREE.Mesh(gripperGeo, armMat);
      gripper.position.set(1, 4.2, 0);
      gripper.castShadow = true;
      robotGroup.add(gripper);

      // Gripper fingers
      const fingerGeo = new THREE.BoxGeometry(0.1, 0.4, 0.15);
      const finger1 = new THREE.Mesh(fingerGeo, baseMat);
      finger1.position.set(1.25, 4.2, -0.15);
      robotGroup.add(finger1);

      const finger2 = new THREE.Mesh(fingerGeo, baseMat);
      finger2.position.set(1.25, 4.2, 0.15);
      robotGroup.add(finger2);

      robotGroup.position.set(x, 0, z);
      scene.add(robotGroup);

      // Add to animated parts for rotation
      animatedPartsRef.current.push({
        mesh: lowerArm,
        type: "robotBase",
        axis: "y",
      });
      animatedPartsRef.current.push({
        mesh: upperArm,
        type: "robotArm1",
        axis: "z",
      });

      return robotGroup;
    };

    // Position robots at automation points
    createRobot(25, 15); // Quality inspection robot
    createRobot(40, -15); // Packaging robot
    createRobot(55, 10); // Stacking robot

    // 🚛 FORKLIFTS (blue industrial vehicles)
    const createForklift = (x: number, z: number, rotation: number = 0) => {
      const forkliftGroup = new THREE.Group();

      // Body
      const bodyGeo = new THREE.BoxGeometry(2, 1.5, 1.5);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x3498db, // Blue
        metalness: 0.6,
        roughness: 0.4,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = 1.5;
      body.castShadow = true;
      forkliftGroup.add(body);

      // Cabin
      const cabinGeo = new THREE.BoxGeometry(1.2, 1, 1.2);
      const cabinMat = new THREE.MeshPhysicalMaterial({
        color: 0x87ceeb,
        metalness: 0.1,
        roughness: 0.1,
        transparent: true,
        opacity: 0.7,
      });
      const cabin = new THREE.Mesh(cabinGeo, cabinMat);
      cabin.position.set(-0.3, 2.5, 0);
      cabin.castShadow = true;
      forkliftGroup.add(cabin);

      // Driver (simplified)
      const driverGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.8, 8);
      const driverMat = new THREE.MeshStandardMaterial({ color: 0x4169e1 });
      const driver = new THREE.Mesh(driverGeo, driverMat);
      driver.position.set(-0.3, 2.5, 0);
      forkliftGroup.add(driver);

      // Forks
      const forkGeo = new THREE.BoxGeometry(0.1, 0.1, 1.5);
      const forkMat = new THREE.MeshStandardMaterial({
        color: 0x555555,
        metalness: 0.9,
        roughness: 0.2,
      });

      const fork1 = new THREE.Mesh(forkGeo, forkMat);
      fork1.position.set(1.2, 0.8, -0.4);
      fork1.castShadow = true;
      forkliftGroup.add(fork1);

      const fork2 = new THREE.Mesh(forkGeo, forkMat);
      fork2.position.set(1.2, 0.8, 0.4);
      fork2.castShadow = true;
      forkliftGroup.add(fork2);

      // Wheels
      const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
      const wheelMat = new THREE.MeshStandardMaterial({
        color: 0x222222,
        roughness: 0.9,
      });

      const wheelPositions = [
        [-0.8, 0.4, -0.8],
        [-0.8, 0.4, 0.8],
        [0.8, 0.4, -0.8],
        [0.8, 0.4, 0.8],
      ];

      wheelPositions.forEach(([wx, wy, wz]) => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(wx, wy, wz);
        wheel.rotation.z = Math.PI / 2;
        wheel.castShadow = true;
        forkliftGroup.add(wheel);
      });

      forkliftGroup.position.set(x, 0, z);
      forkliftGroup.rotation.y = rotation;
      scene.add(forkliftGroup);

      return forkliftGroup;
    };

    // Position forklifts near storage areas
    createForklift(-65, 20, Math.PI / 4);
    createForklift(65, -20, -Math.PI / 3);

    // 📦 CARDBOARD BOXES on PALLETS
    const createBoxStack = (x: number, z: number, height: number = 3) => {
      const stackGroup = new THREE.Group();

      // Wooden pallet
      const palletGeo = new THREE.BoxGeometry(2, 0.2, 2);
      const palletMat = new THREE.MeshStandardMaterial({
        color: 0x8b6f47,
        roughness: 0.9,
      });
      const pallet = new THREE.Mesh(palletGeo, palletMat);
      pallet.position.y = 0.1;
      pallet.castShadow = true;
      pallet.receiveShadow = true;
      stackGroup.add(pallet);

      // Stack boxes
      const boxGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
      const boxMat = new THREE.MeshStandardMaterial({
        color: 0xd4a259, // Cardboard brown
        roughness: 0.8,
        metalness: 0.1,
      });

      for (let layer = 0; layer < height; layer++) {
        for (let bx = 0; bx < 2; bx++) {
          for (let bz = 0; bz < 2; bz++) {
            const box = new THREE.Mesh(boxGeo, boxMat);
            box.position.set(-0.5 + bx * 1, 0.6 + layer * 0.85, -0.5 + bz * 1);
            box.castShadow = true;
            box.receiveShadow = true;
            stackGroup.add(box);
          }
        }
      }

      stackGroup.position.set(x, 0, z);
      scene.add(stackGroup);

      return stackGroup;
    };

    // Position box stacks near packaging and storage
    createBoxStack(-60, 25, 4);
    createBoxStack(-60, 30, 3);
    createBoxStack(50, -25, 5);
    createBoxStack(55, -25, 4);
    createBoxStack(60, -25, 3);
    createBoxStack(65, 25, 4);
    createBoxStack(70, 25, 5);

    // 🏭 WAREHOUSE STRUCTURE for Stages 11 & 12 (Secondary Packaging & Palletizing)
    const createWarehouse = (startX: number, startZ: number) => {
      const warehouseGroup = new THREE.Group();

      // Storage rack rows (blue steel frames)
      const rackMaterial = new THREE.MeshStandardMaterial({
        color: 0x2b4c7e, // Dark blue steel
        roughness: 0.4,
        metalness: 0.6,
      });

      // Create 4 rows of storage racks
      for (let row = 0; row < 4; row++) {
        const rowZ = startZ + row * 8;

        // Left and right rack structures
        for (let side = 0; side < 2; side++) {
          const sideX = startX + (side === 0 ? -6 : 6);

          // Vertical posts
          for (let post = 0; post < 6; post++) {
            const postGeo = new THREE.BoxGeometry(0.3, 8, 0.3);
            const postMesh = new THREE.Mesh(postGeo, rackMaterial);
            postMesh.position.set(sideX + post * 2, 4, rowZ);
            postMesh.castShadow = true;
            postMesh.receiveShadow = true;
            warehouseGroup.add(postMesh);
          }

          // Horizontal beams (3 levels)
          for (let level = 0; level < 3; level++) {
            const levelY = 2.5 + level * 2.5;
            const beamGeo = new THREE.BoxGeometry(10, 0.2, 0.2);
            const beam = new THREE.Mesh(beamGeo, rackMaterial);
            beam.position.set(sideX + 5, levelY, rowZ);
            beam.castShadow = true;
            warehouseGroup.add(beam);

            // Cross beams
            const crossBeamGeo = new THREE.BoxGeometry(0.2, 0.2, 1.5);
            for (let cb = 0; cb < 5; cb++) {
              const crossBeam = new THREE.Mesh(crossBeamGeo, rackMaterial);
              crossBeam.position.set(sideX + cb * 2, levelY, rowZ);
              warehouseGroup.add(crossBeam);
            }
          }
        }
      }

      // Add stored product boxes on racks
      const storedBoxMat = new THREE.MeshStandardMaterial({
        color: 0xd4a259, // Cardboard brown
        roughness: 0.8,
      });

      for (let row = 0; row < 4; row++) {
        const rowZ = startZ + row * 8;
        for (let side = 0; side < 2; side++) {
          const sideX = startX + (side === 0 ? -6 : 6);
          for (let level = 0; level < 3; level++) {
            const levelY = 2.5 + level * 2.5;
            for (let box = 0; box < 4; box++) {
              const boxGeo = new THREE.BoxGeometry(1.8, 0.8, 1.2);
              const boxMesh = new THREE.Mesh(boxGeo, storedBoxMat);
              boxMesh.position.set(sideX + 1 + box * 2, levelY + 0.4, rowZ);
              boxMesh.castShadow = true;
              boxMesh.receiveShadow = true;
              warehouseGroup.add(boxMesh);
            }
          }
        }
      }

      // Warehouse floor markings (white lines)
      const linesMaterial = new THREE.LineBasicMaterial({ color: 0xffffff });
      for (let i = 0; i < 5; i++) {
        const points = [new THREE.Vector3(startX - 8, 0.05, startZ + i * 8), new THREE.Vector3(startX + 18, 0.05, startZ + i * 8)];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geometry, linesMaterial);
        warehouseGroup.add(line);
      }

      warehouseGroup.position.set(0, 0, 0);
      scene.add(warehouseGroup);

      return warehouseGroup;
    };

    // Add warehouse at end of production line (stages 11-12)
    createWarehouse(120, -15);

    // Add additional box stacks in warehouse area
    createBoxStack(85, -10, 5);
    createBoxStack(90, -10, 4);
    createBoxStack(95, -10, 5);
    createBoxStack(85, -5, 4);
    createBoxStack(90, -5, 3);
    createBoxStack(95, -5, 4);

    // 📦 ANIMATED PACKING MACHINE at Stage 10 (Primary Packaging)
    const packingMachineGroup = new THREE.Group();

    // Packing machine base
    const packingBaseGeo = new THREE.BoxGeometry(4, 2, 3);
    const packingBaseMat = new THREE.MeshStandardMaterial({
      color: 0x666666,
      roughness: 0.5,
      metalness: 0.6,
    });
    const packingBase = new THREE.Mesh(packingBaseGeo, packingBaseMat);
    packingBase.position.set(stagesData[9].x, 1, -5);
    packingBase.castShadow = true;
    packingBase.receiveShadow = true;
    packingMachineGroup.add(packingBase);

    // Wrapping rollers (animated)
    const rollerGeo = new THREE.CylinderGeometry(0.3, 0.3, 2.5, 16);
    const rollerMat = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      roughness: 0.3,
      metalness: 0.7,
    });

    const roller1 = new THREE.Mesh(rollerGeo, rollerMat);
    roller1.position.set(stagesData[9].x - 1, 2.5, -5);
    roller1.rotation.z = Math.PI / 2;
    roller1.castShadow = true;
    packingMachineGroup.add(roller1);
    animatedPartsRef.current.push({ mesh: roller1, type: "roller" });

    const roller2 = new THREE.Mesh(rollerGeo, rollerMat);
    roller2.position.set(stagesData[9].x + 1, 2.5, -5);
    roller2.rotation.z = Math.PI / 2;
    roller2.castShadow = true;
    packingMachineGroup.add(roller2);
    animatedPartsRef.current.push({ mesh: roller2, type: "roller" });

    // Film roll
    const filmRollGeo = new THREE.CylinderGeometry(0.4, 0.4, 2, 16);
    const filmRollMat = new THREE.MeshStandardMaterial({
      color: 0xeeeeee,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.8,
    });
    const filmRoll = new THREE.Mesh(filmRollGeo, filmRollMat);
    filmRoll.position.set(stagesData[9].x, 4, -5);
    filmRoll.rotation.z = Math.PI / 2;
    filmRoll.castShadow = true;
    packingMachineGroup.add(filmRoll);
    animatedPartsRef.current.push({ mesh: filmRoll, type: "roller" });

    scene.add(packingMachineGroup);

    // 📦 ANIMATED PACKED BOXES on conveyor
    const packedBoxesRef: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const packedBoxGeo = new THREE.BoxGeometry(0.8, 0.6, 0.6);
      const packedBoxMat = new THREE.MeshStandardMaterial({
        color: 0xd4a259,
        roughness: 0.8,
      });
      const packedBox = new THREE.Mesh(packedBoxGeo, packedBoxMat);
      packedBox.position.set(stagesData[9].x + 5 + i * 3, 3.3, 0);
      packedBox.castShadow = true;
      packedBox.receiveShadow = true;
      scene.add(packedBox);
      packedBoxesRef.push(packedBox);
    }

    // 👷 ANIMATED WORKER carrying boxes to storage
    const packingWorker = createWorker(stagesData[9].x - 5, -5, 0);
    const packingWorkerBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.6, 0.6),
      new THREE.MeshStandardMaterial({ color: 0xd4a259, roughness: 0.8 })
    );
    packingWorkerBox.position.set(0, 1.8, 0.6);
    packingWorkerBox.castShadow = true;
    packingWorker.add(packingWorkerBox);

    // Store worker animation state
    const workerAnimState = {
      startX: stagesData[9].x - 5,
      worker: packingWorker,
      box: packingWorkerBox,
      endX: 90, // Storage area
      direction: 1,
      speed: 0.05,
      carryingBox: true,
    };

    // Create moving biscuit objects
    // Cookie shape: round disc like 🍪 emoji
    const createCookieWithChips = (radius: number, color: number) => {
      const cookieGroup = new THREE.Group();

      // Main cookie body - round disc
      const cookieGeometry = new THREE.CylinderGeometry(radius, radius, 0.08, 32);
      const cookieMaterial = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.9,
        metalness: 0.05,
      });
      const cookie = new THREE.Mesh(cookieGeometry, cookieMaterial);
      cookie.rotation.x = Math.PI / 2; // Lay flat
      cookieGroup.add(cookie);

      // Chocolate chips on top (only for unbaked - tan color)
      if (color === 0xf5deb3) {
        const chipGeometry = new THREE.SphereGeometry(0.04, 8, 8);
        const chipMaterial = new THREE.MeshStandardMaterial({
          color: 0x5c3317, // Dark brown chocolate
          roughness: 0.8,
        });

        // Add 6-8 chocolate chips randomly on surface
        const chipPositions = [
          { x: 0.15, z: 0.1 },
          { x: -0.12, z: 0.15 },
          { x: 0.1, z: -0.15 },
          { x: -0.15, z: -0.08 },
          { x: 0.05, z: 0.2 },
          { x: -0.18, z: 0.05 },
          { x: 0.18, z: -0.05 },
        ];

        chipPositions.forEach((pos) => {
          const chip = new THREE.Mesh(chipGeometry, chipMaterial);
          chip.position.set(pos.x, 0.05, pos.z);
          cookieGroup.add(chip);
        });
      }

      return cookieGroup;
    };

    // Create one cookie object per stage (12 stages)
    for (let i = 0; i < 12; i++) {
      const stage = stagesRef.current[i];
      if (stage) {
        const biscuit = createCookieWithChips(0.4, 0xf5deb3);
        biscuit.position.set(stage.x, 4.5, 0); // Position above conveyor
        biscuit.castShadow = true;
        biscuit.visible = false; // Initially hidden, will show when stage is active
        scene.add(biscuit);
        biscuitMeshesRef.current.push(biscuit);
      }
    }

    // Create flowing materials on conveyor belt (different forms for different stages)
    // Stages 1-2: Flour particles in trays
    // Stage 3: Dough balls (laddoo-like)
    // Stages 4-9: Flat cookies with chips (unbaked)
    // Stage 10+: Packed boxes

    const createFlourParticles = () => {
      const trayGroup = new THREE.Group();

      // Small tray/container
      const trayGeom = new THREE.BoxGeometry(0.6, 0.1, 0.6);
      const trayMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.5 });
      const tray = new THREE.Mesh(trayGeom, trayMat);
      trayGroup.add(tray);

      // Flour particles (small spheres)
      for (let i = 0; i < 15; i++) {
        const particleGeom = new THREE.SphereGeometry(0.03, 8, 8);
        const particleMat = new THREE.MeshStandardMaterial({
          color: 0xf5f5dc, // Beige flour color
          roughness: 0.9,
        });
        const particle = new THREE.Mesh(particleGeom, particleMat);
        particle.position.set((Math.random() - 0.5) * 0.4, 0.08 + Math.random() * 0.1, (Math.random() - 0.5) * 0.4);
        trayGroup.add(particle);
      }

      return trayGroup;
    };

    const createDoughBall = () => {
      // Laddoo-like round sphere
      const doughGeom = new THREE.SphereGeometry(0.4, 16, 16);
      const doughMat = new THREE.MeshStandardMaterial({
        color: 0xf5deb3, // Tan dough color
        roughness: 0.95,
      });
      const dough = new THREE.Mesh(doughGeom, doughMat);
      dough.castShadow = true;
      return dough;
    };

    const createPackedBox = () => {
      const boxGeom = new THREE.BoxGeometry(0.8, 0.6, 0.6);
      const boxMat = new THREE.MeshStandardMaterial({
        color: 0xd4a259, // Cardboard color
        roughness: 0.8,
      });
      const box = new THREE.Mesh(boxGeom, boxMat);
      box.castShadow = true;
      return box;
    };

    // Create 20 flowing items that will change based on position
    for (let i = 0; i < 20; i++) {
      const flowingItem = createCookieWithChips(0.35, 0xf5deb3);
      flowingItem.position.set(-70 + i * 8, 4.5, 0);
      flowingItem.castShadow = true;
      flowingItem.receiveShadow = true;
      flowingItem.userData.type = "cookie"; // Track current type
      scene.add(flowingItem);
      flowingBiscuitsRef.current.push(flowingItem);
    }

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const time = Date.now() * 0.001;
      const currentSpeed = speedRef.current;
      const playing = isPlayingRef.current;

      if (playing) {
        // Animate parts
        animatedPartsRef.current.forEach((part) => {
          switch (part.type) {
            case "roller":
              part.mesh.rotation.x += 0.02 * currentSpeed;
              break;
            case "mixer":
              part.mesh.rotation.y += 0.03 * currentSpeed;
              break;
            case "fan":
              part.mesh.rotation.x += 0.1 * currentSpeed;
              break;
            case "vibrator":
              if (part.axis) {
                (part.mesh.position as any)[part.axis] += Math.sin(time * 20) * 0.02 * currentSpeed;
              }
              break;
            case "nozzle":
              part.mesh.position.y += Math.sin(time * 5 + part.mesh.position.x) * 0.01 * currentSpeed;
              break;
            case "jaw":
              if (part.axis) {
                (part.mesh.position as any)[part.axis] = Math.sin(time * 3) * 0.3;
              }
              break;
            case "pusher":
              if (part.axis) {
                (part.mesh.position as any)[part.axis] = Math.sin(time * 2) * 0.5;
              }
              break;
            case "robotBase":
              part.mesh.rotation.y += 0.01 * currentSpeed;
              break;
            case "robotArm1":
              part.mesh.rotation.z = Math.sin(time * 0.5) * 0.3;
              break;
          }
        });

        // Production progress tracking - Complete full cycle in ~2 minutes
        // 120 seconds / 14 stages = 8.57 seconds per stage
        // At 60fps: 0.00145 * 60 = 0.087 per second, so 1.0 per stage takes ~11.5 seconds
        // Need: 1.0 per stage in 8.57 seconds = 0.00194 per frame at 60fps
        productionProgressRef.current += 0.00194 * currentSpeed; // ~8.5 seconds per stage

        // Auto-advance through stages
        const currentStageIndex = Math.floor(productionProgressRef.current);
        if (currentStageIndex < 12 && currentStageIndex + 1 !== selectedStageRef.current) {
          setSelectedStage(currentStageIndex + 1);
        }

        // Reset progress after completing all stages
        if (productionProgressRef.current >= 12) {
          productionProgressRef.current = 0;
        }

        // Calculate overall progress and current stage progress
        const overallProgress = Math.floor((productionProgressRef.current / 14) * 100);
        setProductionProgress(overallProgress);

        // Calculate current stage completion percentage
        const currentStageProgress = (productionProgressRef.current % 1) * 100; // 0-100%
        setCurrentStageProgress(Math.floor(currentStageProgress));

        // Animate material flow through stages (stage-specific representations)
        biscuitMeshesRef.current.forEach((biscuitMesh, stageIndex) => {
          const currentStageNum = Math.floor(productionProgressRef.current);
          const stageProgress = productionProgressRef.current % 1; // 0 to 1 within current stage

          // Show material only at current and completed stages
          if (stageIndex <= currentStageNum) {
            biscuitMesh.visible = true;
          } else {
            biscuitMesh.visible = false;
          }

          // Update material appearance based on stage (access first child - the cookie mesh)
          const cookieMesh = biscuitMesh.children[0] as THREE.Mesh;
          if (cookieMesh && cookieMesh.material instanceof THREE.MeshStandardMaterial) {
            const mat = cookieMesh.material;

            // Before oven (Stage 6 at index 5): Wheat/tan unbaked cookie color
            if (stageIndex < 5) {
              mat.color.setHex(0xf5deb3); // Wheat/tan (unbaked cookie dough)
              mat.roughness = 0.9;
              // Show chocolate chips
              biscuitMesh.children.forEach((child, i) => {
                if (i > 0) child.visible = true;
              });

              // Shape transformations based on stage
              if (stageIndex < 2) {
                biscuitMesh.scale.set(0.5, 0.5, 0.5); // Raw material particles
              } else if (stageIndex < 4) {
                biscuitMesh.scale.set(1.5, 0.6, 1.5); // Dough forming (flatter)
              } else {
                biscuitMesh.scale.set(1.2, 0.3, 1.2); // Shaped cookie (flat disc)
              }
            }
            // After oven (Stage 6 at index 5+): Golden brown baked cookie
            else {
              mat.color.setHex(0xd2691e); // Golden brown (chocolate)
              mat.roughness = 0.8;
              biscuitMesh.scale.set(1.2, 0.3, 1.2); // Baked cookie shape (flat)
              // Hide chocolate chips after baking (blend into brown color)
              biscuitMesh.children.forEach((child, i) => {
                if (i > 0) child.visible = false;
              });
            }
          }

          // Position material at its stage location
          const stage = stagesRef.current[stageIndex];
          if (stage && stageIndex === currentStageNum) {
            // Animate current stage material progressing to next stage
            const nextStage = stagesRef.current[currentStageNum + 1];
            if (nextStage) {
              const targetX = nextStage.x;
              const startX = stage.x;
              biscuitMesh.position.x = startX + (targetX - startX) * stageProgress;
            } else {
              biscuitMesh.position.x = stage.x;
            }
          } else if (stage) {
            // Completed stages stay at their position
            biscuitMesh.position.x = stage.x;
          }
        });

        // Animate packed boxes moving on conveyor
        packedBoxesRef.forEach((box) => {
          box.position.x += 0.03 * currentSpeed;
          // Reset position when reaching end
          if (box.position.x > stagesData[11].x) {
            box.position.x = stagesData[9].x + 5;
          }
        });

        // Animate flowing materials on conveyor belt (change type based on position)
        flowingBiscuitsRef.current.forEach((item, index) => {
          // Move along the production line
          item.position.x += 0.04 * currentSpeed;

          // Add subtle vertical bobbing
          item.position.y = 4.5 + Math.sin(time * 2 + index * 0.5) * 0.02;

          // Determine what type of material should be shown based on X position
          const xPos = item.position.x;
          let requiredType = "cookie";

          if (xPos < stagesData[2].x) {
            // Stages 1-2: Flour particles in trays
            requiredType = "flour";
          } else if (xPos < stagesData[3].x) {
            // Stage 3: Dough balls
            requiredType = "dough";
          } else if (xPos < stagesData[9].x) {
            // Stages 4-9: Cookies (unbaked then baked)
            requiredType = "cookie";
          } else {
            // Stage 10+: Packed boxes
            requiredType = "box";
          }

          // Change the object if type doesn't match
          if (item.userData.type !== requiredType) {
            const pos = item.position.clone();
            scene.remove(item);

            let newItem: THREE.Object3D;
            if (requiredType === "flour") {
              newItem = createFlourParticles();
            } else if (requiredType === "dough") {
              newItem = createDoughBall();
            } else if (requiredType === "box") {
              newItem = createPackedBox();
            } else {
              newItem = createCookieWithChips(0.35, 0xf5deb3);
            }

            newItem.position.copy(pos);
            newItem.castShadow = true;
            newItem.receiveShadow = true;
            newItem.userData.type = requiredType;
            scene.add(newItem);
            flowingBiscuitsRef.current[index] = newItem;
            return; // Skip rest of animation for this frame
          }

          // Update appearance based on type and position
          if (item.userData.type === "cookie") {
            const cookieMesh = item.children[0] as THREE.Mesh;
            if (cookieMesh && cookieMesh.material instanceof THREE.MeshStandardMaterial) {
              if (xPos < stagesData[5].x) {
                // Before oven (Stage 6) - tan unbaked
                cookieMesh.material.color.setHex(0xf5deb3);
                // Show chocolate chips
                item.children.forEach((child, i) => {
                  if (i > 0) child.visible = true;
                });
              } else {
                // After oven - golden brown baked
                cookieMesh.material.color.setHex(0xd2691e);
                // Hide chips
                item.children.forEach((child, i) => {
                  if (i > 0) child.visible = false;
                });
              }
            }
          } else if (item.userData.type === "flour") {
            // Animate flour particles slightly
            item.children.forEach((child, i) => {
              if (i > 0) {
                // Skip tray
                child.position.y = 0.08 + Math.sin(time * 3 + i) * 0.02;
              }
            });
          }

          // Reset position when reaching end of line
          if (xPos > stagesData[11].x + 5) {
            item.position.x = stagesData[0].x - 5;

            // Reset to flour type at start
            if (item.userData.type !== "flour") {
              scene.remove(item);
              const newFlour = createFlourParticles();
              newFlour.position.set(stagesData[0].x - 5, 4.5, 0);
              newFlour.castShadow = true;
              newFlour.userData.type = "flour";
              scene.add(newFlour);
              flowingBiscuitsRef.current[index] = newFlour;
            }
          }
        });

        // Animate packing worker carrying boxes to storage
        if (workerAnimState.direction === 1) {
          // Moving to storage with box
          workerAnimState.worker.position.x += workerAnimState.speed * currentSpeed;
          workerAnimState.box.visible = true;

          // Bobbing animation while walking
          workerAnimState.worker.position.y = Math.sin(time * 3) * 0.1;

          if (workerAnimState.worker.position.x >= workerAnimState.endX) {
            workerAnimState.direction = -1;
            workerAnimState.worker.rotation.y = Math.PI; // Turn around
          }
        } else {
          // Returning empty to pick up next box
          workerAnimState.worker.position.x -= workerAnimState.speed * currentSpeed;
          workerAnimState.box.visible = false; // Drop the box

          // Bobbing animation while walking
          workerAnimState.worker.position.y = Math.sin(time * 3) * 0.1;

          if (workerAnimState.worker.position.x <= workerAnimState.startX) {
            workerAnimState.direction = 1;
            workerAnimState.worker.rotation.y = 0; // Turn around
          }
        }
      }

      // Update stage highlighting and hover effects
      stagesRef.current.forEach((stage) => {
        if (stage.mesh && stage.mesh.material) {
          const material = stage.mesh.material as THREE.MeshStandardMaterial;
          const currentSelectedStageId = selectedStageRef.current;

          // Selected stage highlighting
          if (stage.id === currentSelectedStageId) {
            material.emissive.setHex(0x333333);
            material.emissiveIntensity = 0.3;
          } else {
            material.emissive.setHex(0x000000);
            material.emissiveIntensity = 0;
          }
        }

        // Apply hover effects separately from selection
        if (stage.group) {
          const currentSelectedStageId = selectedStageRef.current;
          const currentHoveredId = hoveredMachineRef.current;
          stage.group.children.forEach((child) => {
            if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
              if (stage.id === currentHoveredId && stage.id !== currentSelectedStageId) {
                // Blue glow on hover (but not if already selected)
                child.material.emissive.setHex(0x0088ff);
                child.material.emissiveIntensity = 0.4;
              } else if (stage.id !== currentSelectedStageId) {
                // Reset if not hovered and not selected
                child.material.emissive.setHex(0x000000);
                child.material.emissiveIntensity = 0;
              }
            }
          });
        }
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // 🖱️ Mouse interaction handlers
    const handleMouseMove = (event: MouseEvent) => {
      if (!cameraRef.current || !rendererRef.current) return;

      // Calculate mouse position in normalized device coordinates
      const rect = renderer.domElement.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      // Update raycaster
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

      // Check for intersections with stage meshes
      const stageMeshes = stagesRef.current.filter((s) => s.mesh).map((s) => s.mesh as THREE.Mesh);

      const intersects = raycasterRef.current.intersectObjects(stageMeshes, false);

      if (intersects.length > 0) {
        const intersectedStage = stagesRef.current.find((s) => s.mesh === intersects[0].object);
        if (intersectedStage) {
          setHoveredMachine(intersectedStage.id);
          document.body.style.cursor = "pointer";
        }
      } else {
        setHoveredMachine(null);
        document.body.style.cursor = "default";
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (!cameraRef.current || !rendererRef.current) return;

      // Calculate mouse position
      const rect = renderer.domElement.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      // Update raycaster
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

      // Check for intersections
      const stageMeshes = stagesRef.current.filter((s) => s.mesh).map((s) => s.mesh as THREE.Mesh);

      const intersects = raycasterRef.current.intersectObjects(stageMeshes, false);

      if (intersects.length > 0) {
        const intersectedStage = stagesRef.current.find((s) => s.mesh === intersects[0].object);
        if (intersectedStage) {
          const fullStageData = stagesData.find((s) => s.id === intersectedStage.id);
          setClickedMachine(fullStageData || null);
        }
      } else {
        setClickedMachine(null);
      }
    };

    renderer.domElement.addEventListener("mousemove", handleMouseMove);
    renderer.domElement.addEventListener("click", handleClick);

    // Resize handler
    const handleResize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      renderer.domElement.removeEventListener("mousemove", handleMouseMove);
      renderer.domElement.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);

      // Dispose biscuit meshes
      biscuitMeshesRef.current.forEach((biscuit) => {
        biscuit.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            if (child.material instanceof THREE.Material) {
              child.material.dispose();
            }
          }
        });
        scene.remove(biscuit);
      });
      biscuitMeshesRef.current = [];

      renderer.dispose();
      if (canvasRef.current) {
        canvasRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update labels visibility
  useEffect(() => {
    stagesRef.current.forEach((stage) => {
      if (stage.group) {
        stage.group.children.forEach((child) => {
          if (child instanceof THREE.Mesh && child.geometry instanceof THREE.PlaneGeometry) {
            child.visible = showLabels;
          }
        });
      }
    });
  }, [showLabels]);

  // Sync state to refs for animation loop
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    selectedStageRef.current = selectedStage;
  }, [selectedStage]);

  useEffect(() => {
    hoveredMachineRef.current = hoveredMachine;
  }, [hoveredMachine]);

  // 📹 Camera View Switching
  useEffect(() => {
    if (!cameraRef.current || !controlsRef.current) return;

    const camera = cameraRef.current;
    const controls = controlsRef.current;

    switch (cameraView) {
      case "aerial":
        // Top view - see entire production line
        camera.position.set(0, 80, 120);
        controls.target.set(0, 5, 0);
        break;
      case "side":
        // Side view - horizontal perspective
        camera.position.set(-10, 20, 80);
        controls.target.set(0, 10, 0);
        break;
      case "oven":
        // Inside oven view - focused on baking process
        const ovenStage = stagesRef.current.find((s) => s.id === 6);
        if (ovenStage) {
          camera.position.set(ovenStage.x, 8, 15);
          controls.target.set(ovenStage.x, 5, 0);
        }
        break;
    }
  }, [cameraView]);

  // Camera animation when stage changes and autoFollow is on
  useEffect(() => {
    if (autoFollow && controlsRef.current && cameraRef.current && isPlaying) {
      const stage = stagesRef.current.find((s) => s.id === selectedStage);
      if (stage) {
        // Smooth camera transition - zoom closer to see equipment working
        const targetPos = { x: stage.x, y: 15, z: 25 }; // Closer view
        const startPos = {
          x: cameraRef.current.position.x,
          y: cameraRef.current.position.y,
          z: cameraRef.current.position.z,
        };
        const startTarget = {
          x: controlsRef.current.target.x,
          y: controlsRef.current.target.y,
          z: controlsRef.current.target.z,
        };

        let progress = 0;
        const duration = 1500; // 1.5 seconds for smoother transition
        const startTime = Date.now();

        const animateCamera = () => {
          const elapsed = Date.now() - startTime;
          progress = Math.min(elapsed / duration, 1);

          // Easing function (ease-in-out)
          const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;

          if (cameraRef.current && controlsRef.current) {
            cameraRef.current.position.x = startPos.x + (targetPos.x - startPos.x) * eased;
            cameraRef.current.position.y = startPos.y + (targetPos.y - startPos.y) * eased;
            cameraRef.current.position.z = startPos.z + (targetPos.z - startPos.z) * eased;

            controlsRef.current.target.x = startTarget.x + (stage.x - startTarget.x) * eased;
            controlsRef.current.target.y = startTarget.y + (5 - startTarget.y) * eased;
            controlsRef.current.target.z = startTarget.z + (0 - startTarget.z) * eased;
          }

          if (progress < 1) {
            requestAnimationFrame(animateCamera);
          }
        };

        animateCamera();
      }
    }
  }, [selectedStage, autoFollow, isPlaying]);

  const handleStageClick = (stageId: number) => {
    setSelectedStage(stageId);
    setAutoFollow(false);

    const stage = stagesRef.current.find((s) => s.id === stageId);
    if (stage && controlsRef.current && cameraRef.current) {
      controlsRef.current.target.set(stage.x, 5, 0);
      cameraRef.current.position.set(stage.x, 20, 30);
    }
  };

  const handleReset = () => {
    if (controlsRef.current && cameraRef.current) {
      controlsRef.current.target.set(0, 5, 0);
      cameraRef.current.position.set(0, 80, 120); // Back to aerial view
    }
    setSelectedStage(1);
    setIsPlaying(false);
    setProductionProgress(0);
    setCurrentStageProgress(0);
    productionProgressRef.current = 0;

    // Reset all material meshes
    biscuitMeshesRef.current.forEach((biscuitMesh, index) => {
      const stage = stagesRef.current[index];
      if (stage) {
        biscuitMesh.position.x = stage.x;
      }
      biscuitMesh.scale.set(0.5, 0.5, 0.5);
      biscuitMesh.visible = false;
      // Update cookie mesh color (first child)
      const cookieMesh = biscuitMesh.children[0] as THREE.Mesh;
      if (cookieMesh && cookieMesh.material instanceof THREE.MeshStandardMaterial) {
        cookieMesh.material.color.setHex(0xfff8dc); // Light cream
        cookieMesh.material.roughness = 0.8;
      }
    });
  };

  const currentStage = stagesData.find((s) => s.id === selectedStage);

  return (
    <div className="biscuit-plant">
      {/* Top Control Bar */}
      <div className="control-bar">
        <div className="brand">
          <h1>🏭 Biscuit Manufacturing Plant</h1>
          <span>Interactive 3D Digital Twin</span>
        </div>

        <div className="controls">
          <div className={`status-badge ${isPlaying ? "running" : "stopped"}`}>
            <span className="status-pulse"></span>
            {isPlaying ? "Production Active" : "System Idle"}
          </div>

          <button className={`btn ${isPlaying ? "danger" : "success"}`} onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? "⏸ Pause" : "▶ Play"}
          </button>

          <button className={`btn ${autoFollow ? "active" : ""}`} onClick={() => setAutoFollow(!autoFollow)}>
            📍 Auto-Follow: {autoFollow ? "ON" : "OFF"}
          </button>

          <button className={`btn ${showLabels ? "active" : ""}`} onClick={() => setShowLabels(!showLabels)}>
            🏷️ Labels: {showLabels ? "ON" : "OFF"}
          </button>

          {/* Camera View Switcher */}
          <div className="camera-view-group">
            <button className={`btn ${cameraView === "aerial" ? "active" : ""}`} onClick={() => setCameraView("aerial")} title="Top View">
              🛸 Aerial
            </button>
            <button className={`btn ${cameraView === "side" ? "active" : ""}`} onClick={() => setCameraView("side")} title="Side View">
              👁️ Side
            </button>
          </div>

          <button className="btn" onClick={handleReset}>
            🔄 Reset
          </button>
        </div>
      </div>

      {/* Left Panel - Stage Details and Progress (Only visible when playing) */}
      {isPlaying && (
        <div className="left-panel">
          {currentStage && (
            <div className="panel-section">
              <h3>CURRENT STAGE</h3>
              <div className="stage-info">
                <div className="info-row">
                  <span className="label">Stage:</span>
                  <span className="value">{currentStage.id} / 12</span>
                </div>
                <div className="info-row">
                  <span className="label">Name:</span>
                  <span className="value">{currentStage.name}</span>
                </div>
                <div className="info-row">
                  <span className="label">Equipment:</span>
                  <span className="value">{currentStage.equipment}</span>
                </div>
                <div className="info-row">
                  <span className="label">Specs:</span>
                  <span className="value">{currentStage.specs}</span>
                </div>
                <div className="info-row">
                  <span className="label">Capacity:</span>
                  <span className="value">{currentStage.capacity}</span>
                </div>

                {/* Current Stage Progress */}
                <div className="info-row progress-row">
                  <span className="label">Stage Progress:</span>
                  <div className="progress-container">
                    <div className="progress-bar-bg">
                      <div className="progress-bar-fill" style={{ width: `${currentStageProgress}%` }} />
                    </div>
                    <span className="progress-percentage">{currentStageProgress}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="panel-section">
            <h3>OVERALL PROGRESS</h3>
            <div className="production-status">
              <div className="info-row">
                <span className="label">Progress:</span>
                <span className="value">{productionProgress}%</span>
              </div>
              <div className="progress-bar-bg overall-progress">
                <div className="progress-bar-fill" style={{ width: `${productionProgress}%` }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Right Panel - Stage List and Manufacturing Stats */}
      <div className="side-panel">
        <div className="panel-section">
          <h3>PRODUCTION STAGES</h3>
          <div className="stage-list">
            {stagesData.map((stage) => (
              <button
                key={stage.id}
                className={`stage-btn ${selectedStage === stage.id ? "active" : ""}`}
                onClick={() => handleStageClick(stage.id)}
                style={{
                  borderLeftColor: `#${stage.color.toString(16).padStart(6, "0")}`,
                }}
              >
                <span className="stage-num">{stage.id.toString().padStart(2, "0")}</span>
                <span className="stage-name">{stage.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="panel-section">
          <h3>MANUFACTURING INFO</h3>
          <div className="production-status">
            <div className="info-row">
              <span className="label">Estimated Time:</span>
              <span className="value">{isPlaying ? `${Math.ceil((120 * (100 - productionProgress)) / 100)}s remaining` : "~2 min total"}</span>
            </div>
            <div className="info-row">
              <span className="label">Products Manufactured:</span>
              <span className="value">{Math.floor((productionProgress / 100) * 1000)} units</span>
            </div>
          </div>
        </div>

        <div className="panel-section">
          <h3>SPEED CONTROL</h3>
          <div className="speed-control">
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="speed-slider"
            />
            <span className="speed-display">{speed}x</span>
          </div>
        </div>
      </div>

      {/* 3D Canvas */}
      <div ref={canvasRef} className="canvas-container" />

      {/* Floating Machine Info Panel (on click) */}
      {clickedMachine && (
        <div className="machine-info-panel">
          <div className="machine-info-header">
            <h3>{clickedMachine.name}</h3>
            <button className="close-btn" onClick={() => setClickedMachine(null)}>
              ✕
            </button>
          </div>
          <div className="machine-info-body">
            <div className="info-item">
              <span className="info-label">Equipment:</span>
              <span className="info-value">{clickedMachine.equipment}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Specifications:</span>
              <span className="info-value">{clickedMachine.specs}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Capacity:</span>
              <span className="info-value">{clickedMachine.capacity}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Stage:</span>
              <span className="info-value">{clickedMachine.id} of 14</span>
            </div>
          </div>
          <button
            className="btn jump-to-btn"
            onClick={() => {
              setSelectedStage(clickedMachine.id);
              setAutoFollow(false);
              setClickedMachine(null);
            }}
          >
            📍 Jump to Stage
          </button>
        </div>
      )}

      {/* Hover Tooltip - Show equipment name on hover */}
      {hoveredMachine && !clickedMachine && (
        <div className="hover-tooltip">{stagesData.find((s) => s.id === hoveredMachine)?.equipment || "Equipment"}</div>
      )}

      {/* Info Footer */}
      <div className="info-footer">
        <div>🎮 Controls: Left-click & drag to rotate | Scroll to zoom | Right-click & drag to pan | Click machines for details</div>
        <div>⚡ Three.js WebGL Rendering with Interactive Raycasting</div>
      </div>
    </div>
  );
};

export default BiscuitPlant;
