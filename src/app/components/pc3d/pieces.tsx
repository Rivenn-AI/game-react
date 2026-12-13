import { ReactNode, useEffect, useMemo, useRef } from "react";
import { ThreeElements, useFrame } from "@react-three/fiber";
import {
  BoxGeometry,
  CatmullRomCurve3,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  LineBasicMaterial,
  Material,
  MathUtils,
  MeshBasicMaterial,
  Path,
  Shape,
  SpriteMaterial,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ComponentLabel, ComponentType } from "../../../lib/enums/product.enum";
import {
  CANVAS_FONT,
  materials,
  noMotion,
  Position,
  useCanvasTexture,
  useGlow,
  usePc,
} from "./shared";

type MeshProps = Omit<ThreeElements["mesh"], "args" | "ref">;

interface BlockProps extends MeshProps {
  size: Position;
  radius?: number;
  material?: Material;
}

// A box, with round corners if "radius" is given
export function Block({ size, radius = 0, ...props }: BlockProps) {
  const [w, h, d] = size;
  const geometry = useMemo(
    () =>
      radius > 0
        ? new RoundedBoxGeometry(w, h, d, 3, radius)
        : new BoxGeometry(w, h, d),
    [w, h, d, radius],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh castShadow receiveShadow geometry={geometry} dispose={null} {...props} />
  );
}

interface GlowProps extends Omit<BlockProps, "material"> {
  delay: number;
  strength?: number;
}

// A box that is a lamp
export function GlowBlock({ delay, strength, ...props }: GlowProps) {
  const material = useGlow(delay, strength);
  return (
    <Block {...props} material={material} castShadow={false} receiveShadow={false} />
  );
}

// A cable or a pipe that goes through the points
export function Tube({
  points,
  radius,
  material = materials.rubber,
}: {
  points: Position[];
  radius: number;
  material?: Material;
}) {
  const geometry = useMemo(() => {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    return new TubeGeometry(curve, 40, radius, 10);
    // The points never change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh castShadow geometry={geometry} material={material} dispose={null} />;
}

interface LabelProps extends Omit<MeshProps, "material"> {
  text: string;
  size: [number, number];
  color?: string;
}

// Text printed on a part
export function Label({ text, size, color = "#ffffff", ...props }: LabelProps) {
  const width = 512;
  const height = Math.round((width * size[1]) / size[0]);
  const texture = useCanvasTexture(
    width,
    height,
    (ctx) => {
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `800 ${height * 0.8}px ${CANVAS_FONT}`;
      ctx.fillText(text, width / 2, height / 2, width * 0.96);
    },
    text + color,
  );
  return (
    <mesh {...props}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

// ---------- FAN ----------

const getFrameGeometry = () => {
  const shape = new Shape();
  shape.moveTo(-0.58, -0.58);
  shape.lineTo(0.58, -0.58);
  shape.lineTo(0.58, 0.58);
  shape.lineTo(-0.58, 0.58);
  shape.closePath();
  const hole = new Path();
  hole.absarc(0, 0, 0.53, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return new ExtrudeGeometry(shape, {
    depth: 0.2,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    bevelSegments: 2,
    curveSegments: 40,
  }).translate(0, 0, -0.1);
};

const getBladesGeometry = () => {
  const shape = new Shape();
  shape.moveTo(0.02, 0.12);
  shape.bezierCurveTo(0.2, 0.2, 0.25, 0.36, 0.13, 0.49);
  shape.bezierCurveTo(-0.02, 0.51, -0.14, 0.45, -0.15, 0.36);
  shape.bezierCurveTo(-0.08, 0.28, -0.07, 0.2, -0.08, 0.12);
  const blade = new ExtrudeGeometry(shape, {
    depth: 0.015,
    bevelEnabled: false,
    curveSegments: 8,
  }).rotateY(0.45);
  const blades = Array.from({ length: 9 }, (_, i) =>
    blade.clone().rotateZ((i / 9) * Math.PI * 2),
  );
  return mergeGeometries(blades);
};

// All fans use the same two shapes
const frameGeometry = getFrameGeometry();
const bladesGeometry = getBladesGeometry();

interface FanProps extends Omit<ThreeElements["group"], "ref"> {
  delay: number;
  isWhite?: boolean;
  framed?: boolean;
}

export function Fan({ delay, isWhite, framed = true, ...props }: FanProps) {
  const { powerOn } = usePc();
  const blades = useRef<Group>(null);
  const speed = useRef(0);
  const glow = useGlow(delay);
  const body = isWhite ? materials.white : materials.dark;

  useFrame((_, delta) => {
    const target = powerOn && !noMotion() ? 9 : 0;
    speed.current = MathUtils.damp(speed.current, target, 1.2, delta);
    if (blades.current) blades.current.rotation.z -= speed.current * delta;
  });

  return (
    <group {...props}>
      {framed && (
        <mesh castShadow geometry={frameGeometry} material={body} dispose={null} />
      )}
      <group ref={blades}>
        <mesh
          geometry={bladesGeometry}
          material={isWhite ? materials.white : materials.steel}
          dispose={null}
        />
        <mesh rotation-x={Math.PI / 2} material={body} dispose={null}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 24]} />
        </mesh>
      </group>
      {[-0.105, 0.105].map((z) => (
        <mesh key={z} position-z={z} material={glow} dispose={null}>
          <torusGeometry args={[0.535, 0.016, 8, 64]} />
        </mesh>
      ))}
    </group>
  );
}

// ---------- THE PLACE OF A PART ----------

interface SlotProps {
  type: ComponentType;
  position: Position;
  // The size of the pink box that marks the empty place
  size: Position;
  // Where the part goes when the PC is pulled apart
  away?: Position;
  // Where the part comes from when it is chosen
  from?: Position;
  // Text for the pulled apart view
  hasName?: boolean;
  namePosition?: Position;
  children: ReactNode;
}

export function Slot(props: SlotProps) {
  const { names, openStep, apart } = usePc();
  const { type, position, size, away = [0, 0, 0] } = props;
  const name = names[type];
  const group = useRef<Group>(null);

  useFrame(() => {
    const k = apart?.current ?? 0;
    group.current?.position.set(
      position[0] + away[0] * k,
      position[1] + away[1] * k,
      position[2] + away[2] * k,
    );
  });

  return (
    <group ref={group} position={position}>
      {/* With a new name the part is created again, so it flies in again */}
      {name && (
        <FlyIn key={name} from={props.from}>
          {props.children}
        </FlyIn>
      )}
      {!name && openStep === type && <EmptyPlace size={size} />}
      {name && props.hasName && apart && (
        <PartName
          text={ComponentLabel[type]}
          position={props.namePosition ?? [0, size[1] / 2 + 0.35, 0]}
        />
      )}
    </group>
  );
}

// The part comes from the viewer's side, turns and settles into its place
function FlyIn({
  from = [0, 0.5, 4.5],
  children,
}: {
  from?: Position;
  children: ReactNode;
}) {
  const group = useRef<Group>(null);
  const left = useRef(noMotion() ? 0 : 1); // 1 = far away, 0 = in place

  useFrame((_, delta) => {
    if (!group.current) return;
    left.current = MathUtils.damp(left.current, 0, 4.2, Math.min(delta, 0.05));
    const k = left.current < 0.001 ? 0 : left.current;
    group.current.position.set(from[0] * k, from[1] * k, from[2] * k);
    group.current.rotation.set(k * 0.5, k * -0.9, 0);
    group.current.scale.setScalar(1 - k * 0.35);
  });
  return <group ref={group}>{children}</group>;
}

function EmptyPlace({ size }: { size: Position }) {
  const [w, h, d] = size;
  const box = useMemo(() => new BoxGeometry(w, h, d), [w, h, d]);
  const edges = useMemo(() => new EdgesGeometry(box), [box]);
  const fill = useRef<MeshBasicMaterial>(null);
  const line = useRef<LineBasicMaterial>(null);

  useFrame(({ clock }) => {
    const pulse = noMotion() ? 0.5 : (Math.sin(clock.elapsedTime * 3) + 1) / 2;
    if (fill.current) fill.current.opacity = 0.05 + pulse * 0.09;
    if (line.current) line.current.opacity = 0.6 + pulse * 0.4;
  });

  return (
    <>
      <mesh geometry={box}>
        <meshBasicMaterial
          ref={fill}
          color="#ff0a78"
          transparent
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial ref={line} color="#ff5aa5" transparent />
      </lineSegments>
    </>
  );
}

// The name turns to the camera by itself, because it is a sprite
function PartName({ text, position }: { text: string; position: Position }) {
  const { apart } = usePc();
  const material = useRef<SpriteMaterial>(null);
  const texture = useCanvasTexture(
    640,
    96,
    (ctx) => {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 54px ${CANVAS_FONT}`;
      ctx.fillText(text, 320, 48);
    },
    text,
  );
  useFrame(() => {
    const k = apart?.current ?? 0;
    if (material.current) material.current.opacity = MathUtils.clamp(k * 3 - 2, 0, 1);
  });
  return (
    <sprite position={position} scale={[2.6, 0.39, 1]} layers={1} renderOrder={10}>
      <spriteMaterial
        ref={material}
        map={texture}
        transparent
        opacity={0}
        depthTest={false}
      />
    </sprite>
  );
}
