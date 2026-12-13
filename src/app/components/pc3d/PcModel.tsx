import { ComponentType } from "../../../lib/enums/product.enum";
import { Block, Fan, GlowBlock, Label, Slot, Tube } from "./pieces";
import { materials, useCanvasTexture, usePc } from "./shared";

// 1 unit is 10 cm. The case is 4.6 wide, 5 high and 2.4 deep and its center is
// [0, 0, 0]. The glass looks at +z, the motherboard is on the back wall.

export default function PcModel() {
  return (
    <>
      <CaseParts />
      <MotherboardPart />
      <CpuPart />
      <StoragePart />
      <RamPart />
      <CoolerPart />
      <GpuPart />
      <FanParts />
      <PsuPart />
      <MonitorPart />
      <KeyboardPart />
      <MousePart />
    </>
  );
}

function CaseParts() {
  return (
    <>
      <Slot
        type={ComponentType.CASE}
        position={[0, 0, 0]}
        size={[4.7, 5, 2.4]}
        away={[0, 0, -0.96]}
        from={[0, 3.5, 0]}
      >
        {/* Back, floor, roof and the left wall */}
        <Block size={[4.6, 4.9, 0.06]} position={[0, 0, -1.15]} material={materials.panel} />
        <Block size={[4.7, 0.1, 2.4]} radius={0.04} position={[0, -2.45, 0]} material={materials.frame} />
        <Block size={[4.7, 0.1, 2.4]} radius={0.04} position={[0, 2.45, 0]} material={materials.frame} />
        <Block size={[0.06, 4.8, 2.3]} position={[-2.3, 0, 0]} material={materials.panel} />
        {/* Corners */}
        {[
          [-2.3, 1.15],
          [2.3, 1.15],
          [2.3, -1.15],
        ].map(([x, z]) => (
          <Block
            key={`${x}${z}`}
            size={[0.1, 4.9, 0.1]}
            radius={0.03}
            position={[x, 0, z]}
            material={materials.frame}
          />
        ))}
        {/* The shelf above the power supply */}
        <Block size={[4.5, 0.06, 2.2]} position={[0, -1.36, 0]} material={materials.panel} />
        <GlowBlock delay={0.3} size={[4.4, 0.045, 0.03]} position={[0, -1.36, 1.12]} />
        {[-1.9, 1.9].map((x) => (
          <Block
            key={x}
            size={[0.5, 0.14, 2]}
            radius={0.04}
            position={[x, -2.56, 0]}
            material={materials.dark}
          />
        ))}
      </Slot>

      <Slot
        type={ComponentType.CASE}
        position={[0, 0, 1.18]}
        size={[0.01, 0.01, 0.01]}
        away={[0, 0, 3.12]}
        from={[0, 3.5, 0]}
      >
        <Block
          size={[4.5, 4.8, 0.03]}
          material={materials.glass}
          castShadow={false}
          receiveShadow={false}
        />
      </Slot>
    </>
  );
}

// Thin copper lines like on a real board. The numbers are not random, so the
// picture is always the same
const drawBoard = (ctx: CanvasRenderingContext2D) => {
  ctx.fillStyle = "#171c2b";
  ctx.fillRect(0, 0, 840, 1020);
  ctx.strokeStyle = "#34405e";
  ctx.lineWidth = 2;
  for (let i = 0; i < 90; i++) {
    const x = (i * 173) % 840;
    const y = (i * 311) % 1020;
    const length = 60 + ((i * 47) % 160);
    const side = i % 2 === 0 ? 26 : -26;
    for (let line = 0; line < 3; line++) {
      ctx.beginPath();
      ctx.moveTo(x + line * 7, y);
      ctx.lineTo(x + line * 7, y + length);
      ctx.lineTo(x + line * 7 + side, y + length + 26);
      ctx.lineTo(x + line * 7 + side, y + length + 70);
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#7c89ab";
  for (let i = 0; i < 160; i++) {
    ctx.fillRect((i * 257) % 830, (i * 389) % 1010, 5, 5);
  }
};

function MotherboardPart() {
  const picture = useCanvasTexture(840, 1020, drawBoard);
  return (
    <Slot
      type={ComponentType.MOTHERBOARD}
      position={[0, 0.35, -1.04]}
      size={[2.6, 3.1, 0.14]}
      away={[0, 0, -0.12]}
    >
      <Block size={[2.5, 3.05, 0.06]} material={materials.dark} />
      <mesh position-z={0.032} receiveShadow>
        <planeGeometry args={[2.48, 3.03]} />
        <meshStandardMaterial map={picture} roughness={0.55} metalness={0.3} />
      </mesh>
      {/* Ports and heatsinks */}
      <Block size={[0.5, 1.35, 0.36]} radius={0.05} position={[-0.98, 0.8, 0.2]} material={materials.steel} />
      <Block size={[1.15, 0.26, 0.3]} radius={0.05} position={[-0.1, 1.34, 0.18]} material={materials.steel} />
      <Block size={[0.62, 0.62, 0.14]} radius={0.04} position={[0.7, -0.95, 0.1]} material={materials.steel} />
      <GlowBlock delay={0.6} size={[0.03, 1, 0.02]} position={[-0.82, 0.8, 0.39]} />
      {/* Processor socket */}
      <Block size={[0.72, 0.72, 0.05]} position={[-0.1, 0.7, 0.05]} material={materials.silver} />
      <Block size={[0.54, 0.54, 0.06]} position={[-0.1, 0.7, 0.055]} material={materials.dark} />
      {/* Memory slots */}
      {[0.64, 0.79, 0.94, 1.09].map((x) => (
        <Block key={x} size={[0.06, 1.35, 0.08]} position={[x, 0.7, 0.07]} material={materials.dark} />
      ))}
      {/* Slots for cards */}
      {[-0.35, -1.25].map((y) => (
        <Block key={y} size={[1.6, 0.08, 0.1]} position={[-0.25, y, 0.08]} material={materials.silver} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={i}
          position={[-0.6 + i * 0.14, 1.1, 0.1]}
          rotation-x={Math.PI / 2}
          material={materials.silver}
          dispose={null}
        >
          <cylinderGeometry args={[0.045, 0.045, 0.12, 14]} />
        </mesh>
      ))}
      <Block size={[0.12, 0.6, 0.14]} position={[1.18, -0.25, 0.1]} material={materials.dark} />
    </Slot>
  );
}

function CpuPart() {
  const name = usePc().names.CPU ?? "";
  return (
    <Slot
      type={ComponentType.CPU}
      position={[-0.1, 1.05, -0.92]}
      size={[0.56, 0.56, 0.12]}
      away={[0, 0, 0.54]}
    >
      <Block size={[0.5, 0.5, 0.03]} material={materials.green} />
      <Block size={[0.42, 0.42, 0.06]} radius={0.02} position={[0, 0, 0.035]} material={materials.silver} />
      <Label text={name.split(" ")[0]} size={[0.3, 0.1]} color="#30333b" position={[0, 0, 0.068]} />
    </Slot>
  );
}

function StoragePart() {
  return (
    <Slot
      type={ComponentType.STORAGE}
      position={[-0.2, 0.27, -0.93]}
      size={[1.1, 0.28, 0.12]}
      away={[0, -0.06, 0.78]}
    >
      <Block size={[1, 0.22, 0.03]} material={materials.green} />
      {[-0.3, 0, 0.3].map((x) => (
        <Block key={x} size={[0.22, 0.15, 0.03]} position={[x, 0, 0.03]} material={materials.dark} />
      ))}
      <GlowBlock delay={0.8} size={[0.05, 0.05, 0.02]} position={[0.46, 0, 0.03]} />
    </Slot>
  );
}

function RamPart() {
  return (
    <Slot
      type={ComponentType.RAM}
      position={[0.87, 1.05, -0.72]}
      size={[0.5, 1.4, 0.5]}
      away={[0.3, 0.18, 1.02]}
      hasName
      namePosition={[0.1, -0.85, 0]}
    >
      {[-0.08, 0.22].map((x, index) => (
        <group key={x} position-x={x}>
          <Block size={[0.08, 1.33, 0.4]} radius={0.02} material={materials.dark} />
          <Block size={[0.095, 1.1, 0.2]} radius={0.02} material={materials.steel} />
          <GlowBlock
            delay={1.5 + index * 0.2}
            size={[0.085, 1.33, 0.07]}
            radius={0.03}
            position={[0, 0, 0.21]}
          />
        </group>
      ))}
    </Slot>
  );
}

function CoolerPart() {
  const { powerOn } = usePc();
  return (
    <Slot
      type={ComponentType.COOLER}
      position={[0, 1.95, 0.1]}
      size={[3.7, 0.6, 1.3]}
      away={[0, 0.54, 1.14]}
      hasName
    >
      {/* Radiator with three fans under it */}
      <Block size={[3.7, 0.26, 1.2]} radius={0.04} position={[0, 0.26, 0]} material={materials.rubber} />
      {[-1.2, 0, 1.2].map((x, index) => (
        <group key={x} position={[x, 0.02, 0]}>
          <Fan delay={0.9 + index * 0.2} rotation-x={Math.PI / 2} />
          <GlowBlock delay={0.9 + index * 0.2} size={[1, 0.07, 0.02]} position={[0, 0, 0.6]} />
        </group>
      ))}
      {/* Pump on the processor */}
      <group position={[-0.1, -0.9, -0.72]} rotation-x={Math.PI / 2}>
        <mesh castShadow material={materials.rubber} dispose={null}>
          <cylinderGeometry args={[0.4, 0.42, 0.42, 48]} />
        </mesh>
      </group>
      <group position={[-0.1, -0.9, -0.5]}>
        <PumpRing />
        <mesh position-z={0.005}>
          <circleGeometry args={[0.34, 48]} />
          <meshBasicMaterial color="#050509" />
        </mesh>
        {powerOn && <Label text="32°" size={[0.5, 0.26]} position={[0.03, 0, 0.02]} />}
      </group>
      <Tube
        radius={0.065}
        points={[[0.25, -0.8, -0.7], [0.75, -0.55, -0.1], [1.35, -0.3, 0.1], [1.72, 0.15, 0.15]]}
      />
      <Tube
        radius={0.065}
        points={[[0.25, -1, -0.7], [0.95, -0.8, 0], [1.6, -0.45, 0.3], [1.78, 0.15, 0.35]]}
      />
    </Slot>
  );
}

function PumpRing() {
  return (
    <>
      {Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        return (
          <GlowBlock
            key={i}
            delay={1.3 + i * 0.015}
            size={[0.085, 0.03, 0.03]}
            position={[Math.sin(angle) * 0.375, Math.cos(angle) * 0.375, 0.01]}
            rotation-z={-angle}
          />
        );
      })}
    </>
  );
}

// "ASUS TUF Gaming GeForce RTX 5080 16GB" -> "RTX 5080"
const getGpuName = (name: string) =>
  name.match(/(RTX|GTX|RX|Arc) ?\w+( Ti| XT)?/i)?.[0] ?? "GPU";

// The card stands with its fans to the glass, so they can be seen
function GpuPart() {
  const name = usePc().names.GPU ?? "";
  return (
    <Slot
      type={ComponentType.GPU}
      position={[-0.15, -0.6, 0.1]}
      size={[3.3, 1.3, 0.6]}
      away={[0.06, -0.3, 1.8]}
      hasName
      namePosition={[0.2, -0.95, 0]}
    >
      <Block size={[3.2, 1.2, 0.12]} radius={0.05} position={[0, 0, -0.24]} material={materials.steel} />
      <Block size={[3.05, 1.05, 0.26]} position={[0, 0, -0.08]} material={materials.rubber} />
      {/* The front cover between the fans */}
      {[-1.56, 1.56].map((x) => (
        <Block key={x} size={[0.14, 1.22, 0.44]} radius={0.05} position={[x, 0, 0]} material={materials.silver} />
      ))}
      {[-0.57, 0.57].map((y) => (
        <Block key={y} size={[3.2, 0.1, 0.44]} radius={0.04} position={[0, y, 0]} material={materials.silver} />
      ))}
      {[-1, 0, 1].map((x, index) => (
        <Fan key={x} delay={2 + index * 0.1} framed={false} scale={0.92} position={[x, 0, 0.1]} />
      ))}
      <GlowBlock delay={2.3} size={[2.9, 0.035, 0.03]} position={[0, 0.57, 0.23]} />
      <Label
        text={getGpuName(name)}
        size={[0.9, 0.16]}
        color="#20232c"
        position={[0.95, 0.625, 0]}
        rotation-x={-Math.PI / 2}
      />
      {/* Power cable */}
      {[0, 0.07, 0.14].map((x) => (
        <Tube
          key={x}
          radius={0.032}
          material={materials.frame}
          points={[[1 + x, 0.6, -0.1], [1.3 + x, 0.75, -0.25], [1.72 + x, 0.3, -0.4], [1.75 + x, -0.8, -0.4]]}
        />
      ))}
    </Slot>
  );
}

function FanParts() {
  const isWhite = /white/i.test(usePc().names.FAN ?? "");
  return (
    <>
      <Slot
        type={ComponentType.FAN}
        position={[-2.13, 1.3, 0.1]}
        size={[0.26, 1.2, 1.2]}
        away={[-0.96, 0, 0.48]}
      >
        <Fan delay={0.4} isWhite={isWhite} rotation-y={Math.PI / 2} />
      </Slot>
      <Slot
        type={ComponentType.FAN}
        position={[2.12, 0.42, 0.1]}
        size={[0.26, 2.5, 1.2]}
        away={[1.6, 0, 0.3]}
        hasName
        namePosition={[0.2, 1.5, 0]}
      >
        {[0.61, -0.61].map((y, index) => (
          <Fan
            key={y}
            delay={0.6 + index * 0.2}
            isWhite={isWhite}
            position-y={y}
            rotation-y={-Math.PI / 2}
          />
        ))}
      </Slot>
    </>
  );
}

function PsuPart() {
  const watts = usePc().names.PSU?.match(/\d{3,4} ?W/)?.[0] ?? "PSU";
  return (
    <Slot
      type={ComponentType.PSU}
      position={[-0.9, -1.92, 0.1]}
      size={[1.8, 0.95, 1.6]}
      away={[-0.36, -0.36, 1.32]}
      hasName
      namePosition={[0, -0.75, 0]}
    >
      <Block size={[1.7, 0.86, 1.5]} radius={0.05} material={materials.dark} />
      <Block size={[1.5, 0.5, 0.02]} radius={0.01} position={[0, 0, 0.755]} material={materials.steel} />
      <Label text={watts} size={[1.1, 0.34]} color="#15161d" position={[0, 0, 0.77]} />
      {[0, 0.1, 0.2, 0.3].map((z) => (
        <Tube
          key={z}
          radius={0.035}
          material={materials.frame}
          points={[[0.8, 0, z], [1.4, 0.05, z - 0.2], [2.1, 0.5, z - 0.6], [2.12, 1.5, z - 0.9], [2.02, 2, z - 1.15]]}
        />
      ))}
    </Slot>
  );
}

// ---------- DESK ----------

const FLOOR = -2.63;

const drawScreen = (ctx: CanvasRenderingContext2D) => {
  const glow = ctx.createRadialGradient(512, 620, 40, 512, 620, 700);
  glow.addColorStop(0, "#ffffff");
  glow.addColorStop(0.35, "#8a8a8a");
  glow.addColorStop(1, "#161616");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 576);
};

function MonitorPart() {
  const { powerOn } = usePc();
  const picture = useCanvasTexture(1024, 576, drawScreen);
  return (
    <Slot
      type={ComponentType.MONITOR}
      position={[6, FLOOR + 2.35, -0.5]}
      size={[5.5, 3.2, 0.2]}
    >
      <Block size={[5.5, 3.15, 0.12]} radius={0.05} material={materials.frame} />
      <Block size={[5.4, 3.05, 0.02]} position-z={0.06} material={materials.rubber} />
      <Block size={[0.4, 2, 0.16]} radius={0.05} position={[0, -1.3, -0.18]} material={materials.frame} />
      <Block size={[2, 0.08, 1.1]} radius={0.03} position={[0, -2.31, 0]} material={materials.frame} />
      {powerOn && (
        <>
          <Screen picture={picture} />
          <Label text="GAMESTORE" size={[3.6, 0.52]} position={[0, 0.25, 0.085]} />
          <Label text="Ready to play" size={[1.3, 0.22]} position={[0, -0.3, 0.085]} />
        </>
      )}
    </Slot>
  );
}

function Screen({ picture }: { picture: ReturnType<typeof useCanvasTexture> }) {
  const { light } = usePc();
  return (
    <mesh position-z={0.075}>
      <planeGeometry args={[5.3, 2.95]} />
      <meshBasicMaterial
        map={picture}
        color={light.startsWith("#") ? light : "#8a5bff"}
      />
    </mesh>
  );
}

function KeyboardPart() {
  const isWhite = /white/i.test(usePc().names.KEYBOARD ?? "");
  return (
    <Slot
      type={ComponentType.KEYBOARD}
      position={[5.2, FLOOR + 0.14, 2]}
      size={[3.4, 0.28, 1.3]}
    >
      <group rotation-x={0.06}>
        <Block size={[3.3, 0.16, 1.2]} radius={0.05} material={materials.frame} />
        {/* The light comes out between the keys */}
        <GlowBlock delay={2.6} strength={1.3} size={[3.16, 0.02, 1.06]} position-y={0.085} />
        {Array.from({ length: 70 }, (_, i) => (
          <Block
            key={i}
            size={[0.19, 0.1, 0.17]}
            radius={0.025}
            position={[-1.46 + (i % 14) * 0.2245, 0.13, -0.42 + Math.floor(i / 14) * 0.21]}
            material={isWhite ? materials.white : materials.dark}
            receiveShadow={false}
          />
        ))}
      </group>
    </Slot>
  );
}

function MousePart() {
  return (
    <Slot
      type={ComponentType.MOUSE}
      position={[7.75, FLOOR + 0.16, 2]}
      size={[0.8, 0.4, 1.2]}
    >
      <mesh castShadow scale={[0.32, 0.2, 0.52]} material={materials.frame} dispose={null}>
        <sphereGeometry args={[1, 32, 24]} />
      </mesh>
      <GlowBlock delay={2.9} size={[0.05, 0.1, 0.2]} radius={0.02} position={[0, 0.15, -0.26]} />
    </Slot>
  );
}
