import { useMemo, useState, useEffect } from "react";

/* ===== WEAPONS ===== */
const weaponsData = [
  { name: "Scar", rarity: "Legendary", type: "AR", damage: 36, fireRate: 5.5, mag: 30 },
  { name: "AK-47", rarity: "Epic", type: "AR", damage: 33, fireRate: 6.0, mag: 30 },
  { name: "M4A1", rarity: "Rare", type: "AR", damage: 28, fireRate: 7.2, mag: 30 },
  { name: "Pump Shotgun", rarity: "Epic", type: "Shotgun", damage: 110, fireRate: 0.7, mag: 5 },
  { name: "Tac Shotgun", rarity: "Rare", type: "Shotgun", damage: 85, fireRate: 1.3, mag: 8 },
  { name: "Bolt Sniper", rarity: "Rare", type: "Sniper", damage: 105, fireRate: 0.33, mag: 1 },
  { name: "Heavy Sniper", rarity: "Legendary", type: "Sniper", damage: 150, fireRate: 0.2, mag: 1 },
  { name: "SMG", rarity: "Mythic", type: "SMG", damage: 19, fireRate: 13, mag: 40 },
  { name: "Vector SMG", rarity: "Epic", type: "SMG", damage: 21, fireRate: 12, mag: 35 },
];

/* ===== COLORS ===== */
const rarityColor = {
  Legendary: "#ff8c00",
  Epic: "#a855f7",
  Rare: "#3b82f6",
  Mythic: "#eab308",
  Uncommon: "#22c55e",
};

export default function App() {
  const [tab, setTab] = useState("weapons");
  const [rarity, setRarity] = useState("All");
  const [activeWeapon, setActiveWeapon] = useState(null);

  const [clicks, setClicks] = useState(0);
  const [weaponViews, setWeaponViews] = useState(0);
  const [lastAction, setLastAction] = useState("None");

  /* ===== LOAD SAVED DATA ===== */
  useEffect(() => {
    const saved = localStorage.getItem("dashboard");

    if (saved) {
      const data = JSON.parse(saved);
      setClicks(data.clicks || 0);
      setWeaponViews(data.weaponViews || 0);
      setLastAction(data.lastAction || "None");
    }
  }, []);

  /* ===== SAVE DATA ===== */
  useEffect(() => {
    localStorage.setItem(
      "dashboard",
      JSON.stringify({
        clicks,
        weaponViews,
        lastAction,
      })
    );
  }, [clicks, weaponViews, lastAction]);

  const filtered = useMemo(() => {
    return weaponsData.filter(
      (w) => rarity === "All" || w.rarity === rarity
    );
  }, [rarity]);

  const handleWeaponClick = (w) => {
    setActiveWeapon(w.name);
    setClicks((c) => c + 1);
    setWeaponViews((v) => v + 1);
    setLastAction(`Selected ${w.name}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "sans-serif",
        padding: 20,

        /* 🌌 NEON BACKGROUND */
        background: `
          radial-gradient(circle at 20% 20%, rgba(0, 229, 255, 0.25), transparent 40%),
          radial-gradient(circle at 80% 30%, rgba(168, 85, 247, 0.25), transparent 45%),
          radial-gradient(circle at 50% 80%, rgba(34, 197, 94, 0.15), transparent 50%),
          linear-gradient(135deg, #0b001a, #001018, #001a14)
        `,
        color: "white",
        filter: "saturate(1.2) contrast(1.1)",
      }}
    >
      <h1 style={{ textShadow: "0 0 20px #00e5ff" }}>
        ⚡ WEAPON HUB
      </h1>

      <p style={{ opacity: 0.7 }}>Neon Cyber System</p>

      {/* TABS */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button onClick={() => setTab("weapons")}>Weapons</button>
        <button onClick={() => setTab("dashboard")}>Dashboard</button>
      </div>

      {/* ================= DASHBOARD ================= */}
      {tab === "dashboard" && (
        <div
          style={{
            padding: 20,
            borderRadius: 16,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid #00e5ff",
            boxShadow: "0 0 30px rgba(0,229,255,0.3)",
          }}
        >
          <h2>📊 SYSTEM DASHBOARD</h2>

          <p>Clicks: {clicks}</p>
          <p>Weapons viewed: {weaponViews}</p>
          <p>Last action: {lastAction}</p>

          <p style={{ marginTop: 10 }}>
            System Status: <b style={{ color: "#00ff88" }}>ONLINE</b>
          </p>

          <p style={{ opacity: 0.6, fontSize: 12 }}>
            (data saved locally in browser)
          </p>
        </div>
      )}

      {/* ================= WEAPONS ================= */}
      {tab === "weapons" && (
        <>
          {/* FILTER */}
          <select
            onChange={(e) => setRarity(e.target.value)}
            style={{
              padding: 10,
              borderRadius: 8,
              background: "#111",
              color: "white",
              border: "1px solid #00e5ff",
            }}
          >
            <option>All</option>
            <option>Legendary</option>
            <option>Epic</option>
            <option>Rare</option>
            <option>Mythic</option>
            <option>Uncommon</option>
          </select>

          {/* GRID */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 12,
              marginTop: 20,
            }}
          >
            {filtered.map((w) => {
              const isActive = activeWeapon === w.name;

              return (
                <div
                  key={w.name}
                  onClick={() => handleWeaponClick(w)}
                  style={{
                    padding: 16,
                    borderRadius: 14,
                    cursor: "pointer",
                    transition: "0.25s",
                    transform: isActive ? "scale(1.07)" : "scale(1)",
                    background: isActive
                      ? "linear-gradient(135deg, rgba(0,229,255,0.25), rgba(168,85,247,0.15))"
                      : "rgba(255,255,255,0.05)",

                    border: isActive
                      ? "2px solid #00e5ff"
                      : `1px solid ${rarityColor[w.rarity]}`,

                    boxShadow: isActive
                      ? "0 0 25px #00e5ff, 0 0 60px rgba(0,229,255,0.4)"
                      : `0 0 10px ${rarityColor[w.rarity]}55`,
                  }}
                >
                  <h2 style={{ color: rarityColor[w.rarity] }}>
                    {w.name}
                  </h2>

                  <p style={{ fontSize: 12, opacity: 0.7 }}>
                    {w.rarity} • {w.type}
                  </p>

                  <p>DMG: {w.damage}</p>
                  <p>Fire Rate: {w.fireRate}</p>
                  <p>Mag: {w.mag}</p>

                  <p style={{ color: "#00ff88" }}>
                    DPS: {(w.damage * w.fireRate).toFixed(1)}
                  </p>

                  {isActive && (
                    <p style={{ color: "#00e5ff" }}>
                      ⚡ ACTIVE WEAPON
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
