import { useEffect, useState } from "react";
import Goal from "./components/Goal.jsx";
import PowerBar from "./components/PowerBar.jsx";
import MissionCard from "./components/MissionCard.jsx";
import Scoreboard from "./components/Scoreboard.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import usePowerBar from "./hooks/usePowerBar.js";
import { missions } from "./data/missions.js";
import { shoot, directions } from "./utils/shootLogic.js";
import { today, nextStreak, activeStreak } from "./utils/streak.js";

const initial = { xp: 0, goals: 0, kicks: 0, streak: 0, lastDay: null, claimDay: null, claimed: [] };
const messages = {
  gol: "GOL! +10 XP",
  ditepis: "Ditepis kiper! Coba tendang lebih kuat.",
  meleset: "Melambung! Tenaganya terlalu besar.",
};

export default function App() {
  const [data, setData] = useLocalStorage("gol-harian", initial);
  const [choice, setChoice] = useState(null);
  const [shot, setShot] = useState(null);
  const power = usePowerBar(choice !== null && shot === null);

  const day = today();
  const claimed = data.claimDay === day ? data.claimed : [];

  function claim(mission) {
    if (claimed.includes(mission.id)) return;
    setData({
      ...data,
      kicks: data.kicks + mission.reward,
      streak: nextStreak(data.streak, data.lastDay),
      lastDay: day,
      claimDay: day,
      claimed: [...claimed, mission.id],
    });
  }

  function kick() {
    if (!choice || shot || data.kicks < 1) return;
    const outcome = shoot(choice, power);
    const scored = outcome.result === "gol";
    setShot({ ...outcome, choice });
    setData({
      ...data,
      kicks: data.kicks - 1,
      goals: data.goals + (scored ? 1 : 0),
      xp: data.xp + (scored ? 10 : 0),
    });
  }

  // Kembalikan bola dan kiper setelah animasi selesai
  useEffect(() => {
    if (!shot) return;
    const timer = setTimeout(() => {
      setShot(null);
      setChoice(null);
    }, 1600);
    return () => clearTimeout(timer);
  }, [shot]);

  const hint = data.kicks < 1
    ? "Selesaikan misi untuk dapat tendangan."
    : choice ? "Hentikan tenaga di saat yang tepat." : "Pilih arah tembakan.";

  return (
    <main>
      <h1>Gol Harian</h1>
      <p>Bergerak dulu, baru menendang.</p>
      <Scoreboard {...data} streak={activeStreak(data.streak, data.lastDay)} />
      <Goal shot={shot} />
      <p className="status" aria-live="polite">{shot ? messages[shot.result] : hint}</p>

      <div className="row">
        {directions.map((d) => (
          <button
            key={d}
            className={choice === d ? "selected" : ""}
            disabled={!!shot || data.kicks < 1}
            onClick={() => setChoice(d)}
          >
            {d}
          </button>
        ))}
      </div>
      <PowerBar value={power} />
      <button className="kick" disabled={!choice || !!shot || data.kicks < 1} onClick={kick}>
        Tendang
      </button>

      <h2>Misi hari ini</h2>
      {missions.map((m) => (
        <MissionCard key={m.id} mission={m} done={claimed.includes(m.id)} onClaim={claim} />
      ))}
    </main>
  );
}
