import { CSSProperties, useState } from "react";
import { Member } from "../../../lib/types/member";
import { levels } from "../../../lib/data/levels";
import { stopTiltHandler, tiltHandler } from "../../../lib/tilt";
import "../../../css/player-card.css";

const BLADES = [0, 1, 2, 3, 4, 5, 6];

export default function PlayerCard({ member }: { member: Member }) {
  const [flipped, setFlipped] = useState<boolean>(false);

  const points = member.memberPoints;
  const level = levels.filter((item) => points >= item.points).pop() ?? levels[0];
  const next = levels[levels.indexOf(level) + 1];
  const progress = next
    ? (points - level.points) / (next.points - level.points)
    : 1;
  const left = next ? next.points - points : 0;

  const style = {
    "--light": level.color,
    "--progress": `${progress * 100}%`,
  } as CSSProperties;

  return (
    <div className="player-card-box">
      <button
        type="button"
        className={flipped ? "player-card flipped" : "player-card"}
        style={style}
        aria-label={flipped ? "Show my card" : "Show all levels"}
        aria-describedby="player-card-text"
        onClick={() => setFlipped(!flipped)}
        onPointerMove={tiltHandler}
        onPointerLeave={stopTiltHandler}
      >
        <span className="player-card-body">
          <span className="player-side front">
            <span className="player-top">
              <span className="player-brand">
                <b>GAME</b>STORE
              </span>
              <span className="player-level">{level.name}</span>
            </span>

            <span className="player-fan">
              <span className="player-blades">
                {BLADES.map((blade) => (
                  <i
                    key={blade}
                    style={{ rotate: `${(blade * 360) / BLADES.length}deg` }}
                  />
                ))}
              </span>
              <span className="player-points">{points}</span>
            </span>

            <span className="player-bottom">
              <span className="player-name">{member.memberNick}</span>
              <span>Since {new Date(member.createdAt).getFullYear()}</span>
            </span>
          </span>

          <span className="player-side back">
            {levels.map((item) => (
              <span
                key={item.name}
                className={item === level ? "level-row current" : "level-row"}
                style={{ "--light": item.color } as CSSProperties}
              >
                <i />
                <span>{item.name}</span>
                <span>{item.points} pts</span>
              </span>
            ))}
          </span>
        </span>
      </button>

      <p id="player-card-text">
        {next
          ? `${left} more paid ${left === 1 ? "order" : "orders"} to reach ${next.name}.`
          : "You have reached the highest level."}{" "}
        Click the card to see {flipped ? "your points" : "all levels"}.
      </p>
    </div>
  );
}
