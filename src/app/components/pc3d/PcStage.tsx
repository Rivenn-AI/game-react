import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  CircleGeometry,
  Color,
  Fog,
  Group,
  HalfFloatType,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Vector2,
  WebGLRenderTarget,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import PcModel from "./PcModel";
import {
  getLightColor,
  noMotion,
  PcContext,
  PcState,
  useCanvasTexture,
  usePc,
} from "./shared";

export interface PcStageProps extends PcState {
  // The camera goes back so the monitor, keyboard and mouse fit too
  showDesk?: boolean;
  // "hero": the PC leaves a free place for the text
  placement?: "center" | "hero";
  // The PC turns slowly by itself
  sway?: boolean;
}

const ROOM_COLOR = "#0e0a16";
const FLOOR = -2.63;

// The 3D room with the PC. It is a separate file, because three.js is big and
// is loaded only on the pages that need it
export default function PcStage(props: PcStageProps) {
  const { showDesk, placement, sway, ...state } = props;
  const box = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  // Phones and tablets get a simpler picture: no mirror and no shine
  const [isSmall] = useState(() => matchMedia("(max-width: 1000px)").matches);

  // Nothing is drawn while the PC is not on the screen
  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting),
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pc3d-canvas" ref={box}>
      <Canvas
        shadows
        dpr={[1, isSmall ? 1.5 : 1.75]}
        frameloop={isVisible ? "always" : "never"}
        camera={{ fov: 30, near: 1, far: 80, position: [-5, 2.4, 13] }}
        gl={{ toneMapping: NeutralToneMapping, powerPreference: "high-performance" }}
      >
        <PcContext value={state}>
          <color attach="background" args={[ROOM_COLOR]} />
          <fog attach="fog" args={[ROOM_COLOR, 22, 46]} />
          <Room hasMirror={!isSmall} showDesk={showDesk} />
          <Turn sway={sway}>
            <PcModel />
          </Turn>
          <CameraRig showDesk={showDesk} placement={placement} />
          {!isSmall && <Bloom />}
        </PcContext>
      </Canvas>
    </div>
  );
}

// Lights, the floor and the colored light on the wall
function Room({ hasMirror, showDesk }: { hasMirror: boolean; showDesk?: boolean }) {
  const { gl, scene } = useThree();
  const { powerOn, light, apart } = usePc();
  const inside = useRef<PointLight>(null);
  const front = useRef<PointLight>(null);
  const wall = useRef<MeshBasicMaterial>(null);
  const floor = useRef<MeshBasicMaterial>(null);
  const glow = useRef<Mesh>(null);
  const power = useRef(0);
  const dark = useMemo(() => new Color(ROOM_COLOR), []);
  const color = useMemo(() => new Color(), []);

  // Soft reflections on the metal
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const target = generator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 0.42;
    return () => {
      scene.environment = null;
      target.dispose();
      generator.dispose();
    };
  }, [gl, scene]);

  const spot = useCanvasTexture(512, 512, (ctx) => {
    const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.32)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
  });

  const mirror = useMemo(() => {
    if (!hasMirror) return null;
    const result = new Reflector(new CircleGeometry(60, 64), {
      textureWidth: 1024,
      textureHeight: 1024,
      color: 0x8a8a8a,
    });
    result.rotation.x = -Math.PI / 2;
    result.position.y = FLOOR - 0.01;
    return result;
  }, [hasMirror]);
  useEffect(() => () => mirror?.dispose(), [mirror]);

  // The room takes the color of the PC when it is on
  useFrame(({ clock, camera }, delta) => {
    power.current = MathUtils.damp(power.current, powerOn ? 1 : 0, 1.6, delta);
    getLightColor(color, light, clock.elapsedTime);
    const k = power.current;
    if (inside.current) {
      inside.current.color.copy(color);
      inside.current.intensity = 8 * k;
    }
    if (front.current) {
      front.current.color.copy(color);
      front.current.intensity = 12 * k * (1 - 0.8 * (apart?.current ?? 0));
    }
    if (wall.current) {
      wall.current.color.copy(color).lerp(new Color("#5a4a86"), 1 - k);
      wall.current.opacity = 0.16 + 0.12 * k;
    }
    // The mirror does not show the names of the parts (layer 1)
    mirror?.getReflectionCamera(camera).layers.set(0);
    // The glow behind the PC always looks at the camera
    glow.current?.quaternion.copy(camera.quaternion);
    // The far end of the room gets a little of the light too
    const roomColor = color.clone().multiplyScalar(0.07 * k).add(dark);
    (scene.background as Color | null)?.copy(roomColor);
    scene.fog?.color.copy(roomColor);

    if (floor.current) {
      floor.current.color.copy(color);
      floor.current.opacity = 0.34 * k;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[-5, 9, 8]}
        intensity={2.2}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-6}
        shadow-camera-right={10}
        shadow-camera-top={8}
        shadow-camera-bottom={-6}
      />
      {/* A light from behind draws the edges of the case */}
      <directionalLight position={[7, 5, -6]} intensity={2.4} color="#b9c6ff" />
      <pointLight ref={inside} position={[0, 0.6, 0.6]} distance={9} decay={1.6} />
      <pointLight ref={front} position={[0, -1.8, 3.2]} distance={12} decay={1.7} />

      <mesh ref={glow} position={[showDesk ? 3 : 0, 0.5, -9]} scale={[30, 22, 1]}>
        <planeGeometry />
        <meshBasicMaterial
          ref={wall}
          map={spot}
          transparent
          depthWrite={false}
          fog={false}
          toneMapped={false}
        />
      </mesh>

      {mirror && <primitive object={mirror} />}
      <mesh rotation-x={-Math.PI / 2} position-y={FLOOR} receiveShadow>
        <circleGeometry args={[60, 64]} />
        <meshStandardMaterial
          color="#171221"
          roughness={0.95}
          transparent={hasMirror}
          opacity={hasMirror ? 0.82 : 1}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR + 0.01, 1.2]} scale={[13, 10, 1]}>
        <planeGeometry />
        <meshBasicMaterial
          ref={floor}
          map={spot}
          transparent
          opacity={0}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
    </>
  );
}

// Turns the PC: slowly by itself, and to the side when it is pulled apart
function Turn({ sway, children }: { sway?: boolean; children: ReactNode }) {
  const { apart } = usePc();
  const group = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const k = apart?.current ?? 0;
    const move = sway && !noMotion() ? Math.sin(clock.elapsedTime * 0.35) : 0;
    group.current.rotation.y = move * 0.16 * (1 - k * 0.6) + k * 0.62;
    group.current.position.x = k * -0.5;
    group.current.position.z = k * -0.8;
  });
  return <group ref={group}>{children}</group>;
}

type CameraRigProps = Pick<PcStageProps, "showDesk" | "placement">;

// Dragging turns the camera. The distance is calculated from the screen size
function CameraRig({ showDesk, placement }: CameraRigProps) {
  const { apart } = usePc();
  const { gl, size } = useThree();
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const controls = useRef<OrbitControls | null>(null);

  // On wide screens the text is on the left, on narrow screens under the PC
  const isHero = placement === "hero";
  const isWide = size.width > 1000;
  const shiftX = isHero && isWide ? 0.2 : 0;
  const shiftY = isWide ? 0.02 : isHero ? -0.19 : -0.03;
  const space = isHero && !isWide ? 1.5 : isHero ? 1.22 : 1.32;

  useEffect(() => {
    // Layer 1 has the names of the parts
    camera.layers.enable(1);
    const orbit = new OrbitControls(camera, gl.domElement);
    orbit.enableZoom = false;
    orbit.enablePan = false;
    orbit.enableDamping = true;
    orbit.minPolarAngle = 0.85;
    orbit.maxPolarAngle = 1.56;
    orbit.minAzimuthAngle = -1.35;
    orbit.maxAzimuthAngle = 1.35;
    // A finger moving up or down must still scroll the page
    gl.domElement.style.touchAction = "pan-y";
    controls.current = orbit;
    return () => orbit.dispose();
  }, [camera, gl]);

  useEffect(() => {
    const { width, height } = size;
    camera.setViewOffset(
      width,
      height,
      -width * shiftX,
      -height * shiftY,
      width,
      height,
    );
    return () => camera.clearViewOffset();
  }, [camera, size, shiftX, shiftY]);

  useFrame(({ scene }, delta) => {
    const orbit = controls.current;
    if (!orbit) return;
    const k = apart?.current ?? 0;
    const width = (showDesk ? 11.6 : 5.6) + k * 2.6;
    // On narrow screens the text takes the lower half of the hero
    const part = isHero && !isWide ? 2 : 1;
    const height = ((showDesk ? 6.2 : 5.6) + k * 1.5) * part;
    const half = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const aspect = size.width / size.height;
    const distance =
      Math.max(height / 2 / half, width / 2 / (half * aspect)) * space + 1.2;

    const step = Math.min(delta, 0.05);
    const offset = camera.position.clone().sub(orbit.target);
    offset.setLength(MathUtils.damp(offset.length(), distance, 3, step));
    orbit.target.x = MathUtils.damp(orbit.target.x, showDesk ? 3.15 : 0, 3, step);
    orbit.target.y = MathUtils.damp(orbit.target.y, -0.1, 3, step);
    camera.position.copy(orbit.target).add(offset);
    orbit.update();

    // The PC is always in front of the fog, also from far away
    if (scene.fog instanceof Fog) {
      scene.fog.near = offset.length() + 7;
      scene.fog.far = offset.length() + 32;
    }
  });
  return null;
}

// Makes the lamps shine. It draws the picture itself (priority 1)
function Bloom() {
  const { gl, scene, camera, size } = useThree();

  const composer = useMemo(() => {
    const target = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      samples: 4,
    });
    const result = new EffectComposer(gl, target);
    result.addPass(new RenderPass(scene, camera));
    result.addPass(new UnrealBloomPass(new Vector2(256, 256), 0.34, 0.55, 1));
    result.addPass(new OutputPass());
    return result;
  }, [gl, scene, camera]);

  useEffect(() => {
    composer.setPixelRatio(gl.getPixelRatio());
    composer.setSize(size.width, size.height);
  }, [composer, gl, size]);
  useEffect(() => () => composer.dispose(), [composer]);

  useFrame(() => composer.render(), 1);
  return null;
}
