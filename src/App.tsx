import { useEffect, useState } from "react";
import "./App.css";

type Tab = "map" | "character" | "collection";

const ALL_COSTUMES = [
  { id: "c1", name: "빨간 베레모", emoji: "🎩" },
  { id: "c2", name: "선글라스", emoji: "🕶️" },
  { id: "c3", name: "왕관", emoji: "👑" },
  { id: "c4", name: "리본", emoji: "🎀" },
  { id: "c5", name: "별 머리띠", emoji: "⭐" },
  { id: "c6", name: "나비 넥타이", emoji: "🦋" },
];

const ALL_STAMPS = [
  { id: "s1", name: "경복궁", emoji: "🏯" },
  { id: "s2", name: "명동", emoji: "🛍️" },
  { id: "s3", name: "홍대", emoji: "🎨" },
  { id: "s4", name: "한강", emoji: "🌊" },
  { id: "s5", name: "남산타워", emoji: "🗼" },
  { id: "s6", name: "인사동", emoji: "🏺" },
];

const HOTSPOTS = [
  { id: 1, name: "경복궁", x: "38%", y: "28%", description: "조선의 정궁으로 600년 역사를 간직한 서울의 대표 랜드마크입니다.", stampId: "s1" },
  { id: 2, name: "명동", x: "55%", y: "45%", description: "서울 최대의 쇼핑·미식 거리, 트러블메이트와 함께 탐험해봐요.", stampId: "s2" },
  { id: 3, name: "홍대", x: "28%", y: "40%", description: "젊음과 예술이 넘치는 힙한 거리, 숨겨진 카페를 찾아봐요.", stampId: "s3" },
];

type AcquiredItemInfo = { name: string; emoji: string; type: "costume" | "stamp" };

function DailyRewardPopup({ onClaim }: { onClaim: () => void }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.5)",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          padding: "32px 24px 24px",
          width: "calc(100% - 48px)",
          maxWidth: "360px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          animation: "popIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <div style={{ fontSize: "56px", lineHeight: 1 }}>🎫</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#191F28", marginBottom: "6px" }}>
            오늘의 여행 보상
          </div>
          <div style={{ fontSize: "14px", color: "#6B7684", lineHeight: 1.5 }}>
            트러블메이트와 함께하는 서울 탐험!<br />
            오늘의 여행 티켓을 받아보세요.
          </div>
        </div>
        <div
          style={{
            background: "#F2F4F6",
            borderRadius: "12px",
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <span style={{ fontSize: "28px" }}>🎫</span>
          <div>
            <div style={{ fontSize: "13px", color: "#6B7684" }}>획득 예정</div>
            <div style={{ fontSize: "15px", fontWeight: 600, color: "#191F28" }}>여행 티켓 ×1</div>
          </div>
        </div>
        <button
          onClick={onClaim}
          style={{
            width: "100%",
            padding: "14px",
            background: "#3182f6",
            border: "none",
            borderRadius: "12px",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          오늘의 보상 받기
        </button>
      </div>
    </div>
  );
}

function AcquiredAnimation({ item, onDismiss }: { item: AcquiredItemInfo; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      onClick={onDismiss}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.45)",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
          animation: "bounceIn 0.5s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <div style={{ fontSize: "80px", lineHeight: 1 }}>{item.emoji}</div>
        <div
          style={{
            background: "#ffffff",
            borderRadius: "14px",
            padding: "12px 24px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "12px", color: "#6B7684", marginBottom: "4px" }}>
            {item.type === "costume" ? "코스튬 획득!" : "스탬프 획득!"}
          </div>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#191F28" }}>{item.name}</div>
        </div>
        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>화면을 탭하면 닫힙니다</div>
      </div>
    </div>
  );
}

function CheckInSheet({
  spot,
  alreadyCheckedIn,
  onCheckIn,
  onClose,
}: {
  spot: typeof HOTSPOTS[0];
  alreadyCheckedIn: boolean;
  onCheckIn: () => void;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }}
      />
      <div
        style={{
          position: "relative",
          background: "#ffffff",
          borderRadius: "20px 20px 0 0",
          padding: "12px 24px 32px",
          animation: "slideUp 0.3s ease",
          paddingBottom: "calc(32px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        {/* Handle bar */}
        <div
          style={{
            width: "36px",
            height: "4px",
            background: "#E5E8EB",
            borderRadius: "2px",
            margin: "0 auto 20px",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              background: "#EBF3FE",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
            }}
          >
            📍
          </div>
          <div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "#191F28" }}>{spot.name}</div>
            <div style={{ fontSize: "13px", color: "#6B7684" }}>서울 명소</div>
          </div>
        </div>
        <div
          style={{
            fontSize: "14px",
            color: "#4E5968",
            lineHeight: 1.6,
            marginBottom: "16px",
          }}
        >
          {spot.description}
        </div>
        {!alreadyCheckedIn && (
          <div
            style={{
              background: "#F2F4F6",
              borderRadius: "10px",
              padding: "10px 14px",
              fontSize: "13px",
              color: "#6B7684",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span>🎁</span>
            <span>체크인하면 랜덤 아이템을 획득할 수 있어요!</span>
          </div>
        )}
        <button
          onClick={alreadyCheckedIn ? onClose : onCheckIn}
          style={{
            width: "100%",
            padding: "14px",
            background: alreadyCheckedIn ? "#E5E8EB" : "#3182f6",
            border: "none",
            borderRadius: "12px",
            color: alreadyCheckedIn ? "#6B7684" : "#ffffff",
            fontSize: "16px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {alreadyCheckedIn ? "이미 체크인한 장소입니다" : "체크인하기"}
        </button>
      </div>
    </div>
  );
}

function MapView({ onPinClick }: { onPinClick: (spot: typeof HOTSPOTS[0]) => void }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#e8f0e8" }}>
      <svg
        viewBox="0 0 400 500"
        style={{ width: "100%", height: "100%" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="500" fill="#e8f0e8" />

        <rect x="20" y="20" width="80" height="60" rx="4" fill="#d4e0c8" />
        <rect x="110" y="20" width="100" height="40" rx="4" fill="#d4e0c8" />
        <rect x="220" y="20" width="80" height="70" rx="4" fill="#d4e0c8" />
        <rect x="310" y="20" width="70" height="50" rx="4" fill="#d4e0c8" />
        <rect x="20" y="100" width="60" height="80" rx="4" fill="#d4e0c8" />
        <rect x="100" y="80" width="90" height="60" rx="4" fill="#d4e0c8" />
        <rect x="200" y="100" width="70" height="50" rx="4" fill="#d4e0c8" />
        <rect x="280" y="90" width="100" height="70" rx="4" fill="#d4e0c8" />
        <rect x="20" y="200" width="70" height="60" rx="4" fill="#d4e0c8" />
        <rect x="100" y="180" width="80" height="70" rx="4" fill="#d4e0c8" />
        <rect x="200" y="190" width="90" height="55" rx="4" fill="#d4e0c8" />
        <rect x="300" y="180" width="80" height="80" rx="4" fill="#d4e0c8" />
        <rect x="20" y="300" width="100" height="50" rx="4" fill="#d4e0c8" />
        <rect x="140" y="290" width="70" height="60" rx="4" fill="#d4e0c8" />
        <rect x="230" y="300" width="80" height="50" rx="4" fill="#d4e0c8" />
        <rect x="320" y="295" width="60" height="55" rx="4" fill="#d4e0c8" />
        <rect x="20" y="390" width="80" height="60" rx="4" fill="#d4e0c8" />
        <rect x="120" y="380" width="90" height="70" rx="4" fill="#d4e0c8" />
        <rect x="230" y="390" width="70" height="60" rx="4" fill="#d4e0c8" />
        <rect x="320" y="385" width="60" height="65" rx="4" fill="#d4e0c8" />

        <rect x="0" y="90" width="400" height="10" fill="#ffffff" opacity="0.9" />
        <rect x="0" y="175" width="400" height="8" fill="#ffffff" opacity="0.9" />
        <rect x="0" y="275" width="400" height="12" fill="#ffffff" opacity="0.9" />
        <rect x="0" y="375" width="400" height="8" fill="#ffffff" opacity="0.9" />

        <rect x="90" y="0" width="10" height="500" fill="#ffffff" opacity="0.9" />
        <rect x="190" y="0" width="8" height="500" fill="#ffffff" opacity="0.9" />
        <rect x="290" y="0" width="10" height="500" fill="#ffffff" opacity="0.9" />

        <path
          d="M 0 320 Q 100 310 200 325 Q 300 340 400 315"
          stroke="#7bb8e8"
          strokeWidth="28"
          fill="none"
          opacity="0.85"
        />
        <path
          d="M 0 320 Q 100 310 200 325 Q 300 340 400 315"
          stroke="#9ecef0"
          strokeWidth="24"
          fill="none"
          opacity="0.6"
        />
        <text x="185" y="330" fontSize="10" fill="#4a90d9" textAnchor="middle" fontFamily="sans-serif" fontWeight="500">
          한강
        </text>

        <ellipse cx="150" cy="55" rx="25" ry="18" fill="#b8d4a8" opacity="0.8" />
        <ellipse cx="340" cy="240" rx="20" ry="15" fill="#b8d4a8" opacity="0.8" />
        <ellipse cx="80" cy="350" rx="22" ry="16" fill="#b8d4a8" opacity="0.8" />

        <line x1="20" y1="478" x2="70" y2="478" stroke="#666" strokeWidth="1.5" />
        <line x1="20" y1="474" x2="20" y2="482" stroke="#666" strokeWidth="1.5" />
        <line x1="70" y1="474" x2="70" y2="482" stroke="#666" strokeWidth="1.5" />
        <text x="45" y="473" fontSize="8" fill="#666" textAnchor="middle" fontFamily="sans-serif">
          2km
        </text>
      </svg>

      {HOTSPOTS.map((spot) => (
        <button
          key={spot.id}
          onClick={() => onPinClick(spot)}
          style={{
            position: "absolute",
            left: spot.x,
            top: spot.y,
            transform: "translate(-50%, -100%)",
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <svg width="32" height="40" viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 0C7.163 0 0 7.163 0 16c0 10 16 24 16 24S32 26 32 16C32 7.163 24.837 0 16 0z"
              fill="#3182f6"
            />
            <circle cx="16" cy="16" r="6" fill="#ffffff" />
          </svg>
        </button>
      ))}
    </div>
  );
}

function CharacterDisplay({ costumeId }: { costumeId: string | null }) {
  const costume = costumeId ? ALL_COSTUMES.find((c) => c.id === costumeId) : null;

  return (
    <div style={{ position: "relative", width: "140px", height: "140px" }}>
      <svg width="140" height="140" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        {/* Ears */}
        <circle cx="35" cy="38" r="20" fill="#D4A97A" />
        <circle cx="35" cy="38" r="13" fill="#E8C49A" />
        <circle cx="105" cy="38" r="20" fill="#D4A97A" />
        <circle cx="105" cy="38" r="13" fill="#E8C49A" />
        {/* Body */}
        <ellipse cx="70" cy="95" rx="38" ry="34" fill="#D4A97A" />
        {/* Head */}
        <circle cx="70" cy="65" r="42" fill="#E8C49A" />
        {/* Belly */}
        <ellipse cx="70" cy="98" rx="24" ry="20" fill="#F0D5B0" />
        {/* Eyes */}
        <circle cx="55" cy="58" r="6" fill="#3D2B1F" />
        <circle cx="85" cy="58" r="6" fill="#3D2B1F" />
        <circle cx="57" cy="56" r="2" fill="#ffffff" />
        <circle cx="87" cy="56" r="2" fill="#ffffff" />
        {/* Nose */}
        <ellipse cx="70" cy="70" rx="5" ry="3.5" fill="#C47A5A" />
        {/* Mouth */}
        <path d="M 63 75 Q 70 81 77 75" stroke="#C47A5A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Blush */}
        <ellipse cx="47" cy="68" rx="8" ry="5" fill="#F0A0A0" opacity="0.5" />
        <ellipse cx="93" cy="68" rx="8" ry="5" fill="#F0A0A0" opacity="0.5" />
      </svg>
      {costume && (
        <div
          style={{
            position: "absolute",
            top: "-8px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "36px",
            lineHeight: 1,
          }}
        >
          {costume.emoji}
        </div>
      )}
    </div>
  );
}

function CharacterView({
  acquiredCostumes,
  appliedCostume,
  onApplyCostume,
}: {
  acquiredCostumes: string[];
  appliedCostume: string | null;
  onApplyCostume: (id: string | null) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(160deg, #3182f6 0%, #5ba3f9 100%)",
          padding: "24px 20px 32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>나의 트러블메이트</div>
        <div style={{ fontSize: "20px", fontWeight: 700, color: "#ffffff", marginBottom: "16px" }}>
          트러블메이트
        </div>
        <CharacterDisplay costumeId={appliedCostume} />
        {appliedCostume && (
          <button
            onClick={() => onApplyCostume(null)}
            style={{
              marginTop: "12px",
              padding: "6px 16px",
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: "20px",
              color: "#ffffff",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            코스튬 제거
          </button>
        )}
      </div>

      {/* Costume grid */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        <div style={{ fontSize: "15px", fontWeight: 600, color: "#191F28", marginBottom: "12px" }}>
          보유 코스튬 ({acquiredCostumes.length}/{ALL_COSTUMES.length})
        </div>
        {acquiredCostumes.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px 0",
              color: "#98989F",
              fontSize: "14px",
            }}
          >
            아직 획득한 코스튬이 없어요.<br />
            지도에서 장소를 체크인해보세요!
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "10px",
            }}
          >
            {acquiredCostumes.map((id) => {
              const costume = ALL_COSTUMES.find((c) => c.id === id);
              if (!costume) return null;
              const isApplied = appliedCostume === id;
              return (
                <button
                  key={id}
                  onClick={() => onApplyCostume(isApplied ? null : id)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                    padding: "14px 8px",
                    background: isApplied ? "#EBF3FE" : "#F9FAFB",
                    border: `2px solid ${isApplied ? "#3182f6" : "#E5E8EB"}`,
                    borderRadius: "12px",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: "32px", lineHeight: 1 }}>{costume.emoji}</span>
                  <span style={{ fontSize: "11px", color: isApplied ? "#3182f6" : "#4E5968", fontWeight: isApplied ? 600 : 400 }}>
                    {costume.name}
                  </span>
                  {isApplied && (
                    <span
                      style={{
                        fontSize: "10px",
                        background: "#3182f6",
                        color: "#ffffff",
                        borderRadius: "4px",
                        padding: "1px 6px",
                      }}
                    >
                      착용 중
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function CollectionView({ acquiredStamps }: { acquiredStamps: string[] }) {
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "20px" }}>
      <div style={{ fontSize: "20px", fontWeight: 700, color: "#191F28", marginBottom: "4px" }}>
        스탬프 컬렉션
      </div>
      <div style={{ fontSize: "13px", color: "#6B7684", marginBottom: "20px" }}>
        {acquiredStamps.length}/{ALL_STAMPS.length}개 획득
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
        }}
      >
        {ALL_STAMPS.map((stamp) => {
          const acquired = acquiredStamps.includes(stamp.id);
          return (
            <div
              key={stamp.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                padding: "16px 8px",
                background: acquired ? "#EBF3FE" : "#F2F4F6",
                border: `2px solid ${acquired ? "#3182f6" : "#E5E8EB"}`,
                borderRadius: "14px",
                opacity: acquired ? 1 : 0.35,
              }}
            >
              <span style={{ fontSize: "36px", lineHeight: 1 }}>{stamp.emoji}</span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: acquired ? 600 : 400,
                  color: acquired ? "#3182f6" : "#4E5968",
                  textAlign: "center",
                }}
              >
                {stamp.name}
              </span>
              {acquired && (
                <span
                  style={{
                    fontSize: "10px",
                    background: "#3182f6",
                    color: "#ffffff",
                    borderRadius: "4px",
                    padding: "1px 6px",
                  }}
                >
                  획득
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TabBar({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "map", label: "지도", icon: "🗺" },
    { key: "character", label: "캐릭터", icon: "🧸" },
    { key: "collection", label: "컬렉션", icon: "⭐" },
  ];

  return (
    <div
      style={{
        display: "flex",
        borderTop: "1px solid #E5E8EB",
        background: "#ffffff",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {tabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
              padding: "10px 0 12px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: isActive ? "#3182f6" : "#98989F",
            }}
          >
            <span style={{ fontSize: "22px", lineHeight: 1 }}>{tab.icon}</span>
            <span style={{ fontSize: "11px", fontWeight: isActive ? 600 : 400, lineHeight: 1 }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("map");
  const [acquiredCostumes, setAcquiredCostumes] = useState<string[]>([]);
  const [acquiredStamps, setAcquiredStamps] = useState<string[]>([]);
  const [appliedCostume, setAppliedCostume] = useState<string | null>(null);
  const [checkedInSpots, setCheckedInSpots] = useState<number[]>([]);
  const [activeSheet, setActiveSheet] = useState<typeof HOTSPOTS[0] | null>(null);
  const [acquiredItem, setAcquiredItem] = useState<AcquiredItemInfo | null>(null);
  const [showDailyReward, setShowDailyReward] = useState(true);

  function handleCheckIn() {
    if (!activeSheet) return;

    const stamp = ALL_STAMPS.find((s) => s.id === activeSheet.stampId);
    let earned: AcquiredItemInfo | null = null;

    if (stamp && !acquiredStamps.includes(stamp.id)) {
      setAcquiredStamps((prev) => [...prev, stamp.id]);
      earned = { name: stamp.name, emoji: stamp.emoji, type: "stamp" };
    } else {
      const unacquiredCostumes = ALL_COSTUMES.filter((c) => !acquiredCostumes.includes(c.id));
      if (unacquiredCostumes.length > 0) {
        const pick = unacquiredCostumes[Math.floor(Math.random() * unacquiredCostumes.length)];
        setAcquiredCostumes((prev) => [...prev, pick.id]);
        earned = { name: pick.name, emoji: pick.emoji, type: "costume" };
      } else {
        const unacquiredStamps = ALL_STAMPS.filter((s) => !acquiredStamps.includes(s.id));
        if (unacquiredStamps.length > 0) {
          const pick = unacquiredStamps[Math.floor(Math.random() * unacquiredStamps.length)];
          setAcquiredStamps((prev) => [...prev, pick.id]);
          earned = { name: pick.name, emoji: pick.emoji, type: "stamp" };
        }
      }
    }

    setCheckedInSpots((prev) => [...prev, activeSheet.id]);
    setActiveSheet(null);
    if (earned) setAcquiredItem(earned);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <div style={{ flex: 1, overflow: "hidden" }}>
        {activeTab === "map" && (
          <MapView onPinClick={(spot) => setActiveSheet(spot)} />
        )}
        {activeTab === "character" && (
          <CharacterView
            acquiredCostumes={acquiredCostumes}
            appliedCostume={appliedCostume}
            onApplyCostume={setAppliedCostume}
          />
        )}
        {activeTab === "collection" && (
          <CollectionView acquiredStamps={acquiredStamps} />
        )}
      </div>
      <TabBar active={activeTab} onChange={setActiveTab} />

      {showDailyReward && (
        <DailyRewardPopup onClaim={() => setShowDailyReward(false)} />
      )}

      {activeSheet && !showDailyReward && (
        <CheckInSheet
          spot={activeSheet}
          alreadyCheckedIn={checkedInSpots.includes(activeSheet.id)}
          onCheckIn={handleCheckIn}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {acquiredItem && !showDailyReward && (
        <AcquiredAnimation item={acquiredItem} onDismiss={() => setAcquiredItem(null)} />
      )}
    </div>
  );
}

export default App;
