/** Tournaments — bosh sahifadagi turnirlar (statik ma'lumot) */
export interface Tournament {
  id: number;
  game: string;
  title: string;
  date: string;
  prize: string;
  format: string;
}

export const tournaments: Tournament[] = [
  {
    id: 1,
    game: "CS2",
    title: "Winter Clash",
    date: "Dec 14",
    prize: "$2,000",
    format: "5v5 · Online",
  },
  {
    id: 2,
    game: "Dota 2",
    title: "Ancient Cup",
    date: "Dec 21",
    prize: "$1,500",
    format: "5v5 · LAN",
  },
  {
    id: 3,
    game: "Valorant",
    title: "Spike Rush Open",
    date: "Jan 04",
    prize: "$1,000",
    format: "5v5 · Online",
  },
  {
    id: 4,
    game: "EA FC",
    title: "1v1 Showdown",
    date: "Jan 11",
    prize: "$500",
    format: "1v1 · LAN",
  },
];
