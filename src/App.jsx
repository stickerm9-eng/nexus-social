import { useState } from "react";

const USERS = [
  { id: 1, name: "Luna Reyes", handle: "@lunareyes", avatar: "LR", color: "#e879f9", bio: "Diseñadora · Soñadora · 🌙", followers: 2341, following: 187 },
  { id: 2, name: "Mateo Silva", handle: "@mateosilva", avatar: "MS", color: "#38bdf8", bio: "Dev de día, músico de noche 🎸", followers: 891, following: 432 },
  { id: 3, name: "Valentina Cruz", handle: "@vcruz", avatar: "VC", color: "#4ade80", bio: "Fotógrafa 📷 | Viajera 🌍", followers: 5102, following: 290 },
  { id: 4, name: "Andrés Mora", handle: "@andresmora", avatar: "AM", color: "#fb923c", bio: "Escritor de mundos imposibles ✍️", followers: 3478, following: 512 },
];

const INITIAL_POSTS = [
  { id: 1, userId: 3, text: "Golden hour desde las montañas 🌅 Hay momentos que ninguna cámara puede capturar del todo, pero uno lo intenta igual.", time: "hace 2 min", likes: 142, comments: 18, shares: 7, liked: false, tag: "foto" },
  { id: 2, userId: 1, text: "¿Por qué el diseño minimalista sigue siendo relevante en 2026? Hilo 🧵 sobre cómo menos puede ser infinitamente más.", time: "hace 15 min", likes: 89, comments: 34, shares: 22, liked: false, tag: "diseño" },
  { id: 3, userId: 4, text: "Escribí un cuento en 6 palabras: \"Vendí mi reloj. Compré más tiempo.\" ¿Cuál es el tuyo?", time: "hace 1h", likes: 312, comments: 97, shares: 45, liked: false, tag: "escritura" },
  { id: 4, userId: 2, text: "Acabo de terminar mi primera canción generativa. La IA propone, yo dispongo. La colaboración entre humano y máquina es el futuro del arte. 🎵", time: "hace 3h", likes: 56, comments: 12, shares: 3, liked: false, tag: "música" },
];

const TAG_COLORS = { foto: "#e879f9", diseño: "#38bdf8", escritura: "#fb923c", música: "#4ade80", general: "#a78bfa" };
const ME = { id: 0, name: "Tú", handle: "@yo", avatar: "TU", color: "#a78bfa" };

function Avatar({ user, size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${user.color}cc, ${user.color}44)`,
      border: `2px solid ${user.color}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.3, fontWeight: 700, color: "#fff",
      flexShrink: 0, letterSpacing: 0.5,
      boxShadow: `0 0 12px ${user.color}55`,
    }}>
      {user.avatar}
    </div>
  );
}

function ActionBtn({ icon, count, color, onClick, active }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 5,
      background: active ? `${color}22` : "transparent",
      border: `1px solid ${active ? color + "55" : "#ffffff08"}`,
      color: active ? color : "#64748b",
      padding: "6px 14px", borderRadius: 20, cursor: "pointer",
      fontSize: 13, fontWeight: 600, transition: "all 0.2s",
    }}>
      <span style={{ fontSize: 15 }}>{icon}</span>
      <span>{count}</span>
    </button>
  );
}

function PostCard({ post, onLike, onDelete, isOwn }) {
  const author = USERS.find(u => u.id === post.userId) || ME;
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [localComments, setLocalComments] = useState([]);
  const tagColor = TAG_COLORS[post.tag] || TAG_COLORS.general;

  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1a2e 60%, #16213e 100%)",
      border: "1px solid #ffffff12", borderRadius: 20,
      padding: "20px 22px", marginBottom: 16,
      animation: "slideIn 0.4s ease",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
        <Avatar user={author} size={44} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 15 }}>{author.name}</span>
            <span style={{ color: "#64748b", fontSize: 13 }}>{author.handle}</span>
            <span style={{ background: `${tagColor}22`, color: tagColor, fontSize: 11, padding: "2px 8px", borderRadius: 20, border: `1px solid ${tagColor}44`, fontWeight: 600 }}>#{post.tag}</span>
            <span style={{ color: "#374151", fontSize: 12, marginLeft: "auto" }}>{post.time}</span>
            {isOwn && (
              <button onClick={() => onDelete(post.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 14, padding: "2px 6px" }}>✕</button>
            )}
          </div>
          <p style={{ color: "#cbd5e1", fontSize: 15, lineHeight: 1.65, marginTop: 8, marginBottom: 0 }}>{post.text}</p>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, borderTop: "1px solid #ffffff0a", paddingTop: 14 }}>
        <ActionBtn icon={post.liked ? "♥" : "♡"} count={post.likes} active={post.liked} color="#f43f5e" onClick={() => onLike(post.id)} />
        <ActionBtn icon="💬" count={post.comments + localComments.length} color="#38bdf8" onClick={() => setCommentOpen(!commentOpen)} />
        <ActionBtn icon="↗" count={post.shares} color="#4ade80" onClick={() => {}} />
      </div>
      {commentOpen && (
        <div style={{ marginTop: 14, borderTop: "1px solid #ffffff08", paddingTop: 12 }}>
          {localComments.map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <Avatar user={ME} size={28} />
              <div style={{ background: "#0f172a", borderRadius: 10, padding: "6px 12px", flex: 1 }}>
                <span style={{ color: "#a78bfa", fontSize: 12, fontWeight: 600 }}>Tú</span>
                <p style={{ color: "#94a3b8", fontSize: 13, margin: "2px 0 0" }}>{c}</p>
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8 }}>
            <Avatar user={ME} size={30} />
            <input
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && commentText.trim()) { setLocalComments([...localComments, commentText.trim()]); setCommentText(""); } }}
              placeholder="Escribe un comentario..."
              style={{ flex: 1, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 20, padding: "8px 16px", color: "#e2e8f0", fontSize: 13, outline: "none" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ComposeBox({ onPost }) {
  const [text, setText] = useState("");
  const [tag, setTag] = useState("general");

  const handlePost = () => {
    if (!text.trim()) return;
    onPost({ text: text.trim(), tag });
    setText("");
    setTag("general");
  };

  return (
    <div style={{ background: "linear-gradient(135deg, #1a1a2e, #12122a)", border: "1px solid #ffffff12", borderRadius: 20, padding: "18px 20px", marginBottom: 20 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <Avatar user={ME} size={42} />
        <div style={{ flex: 1 }}>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="¿Qué está pasando?"
            style={{ width: "100%", background: "transparent", border: "none", color: "#e2e8f0", fontSize: 15, resize: "none", outline: "none", lineHeight: 1.6, minHeight: 70, fontFamily: "inherit" }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            {Object.entries(TAG_COLORS).map(([t, c]) => (
              <button key={t} onClick={() => setTag(t)} style={{
                background: tag === t ? `${c}33` : "transparent",
                border: `1px solid ${tag === t ? c : c + "44"}`,
                color: tag === t ? c : c + "99",
                padding: "3px 10px", borderRadius: 20, fontSize: 11, cursor: "pointer", fontWeight: 600,
              }}>#{t}</button>
            ))}
            <button onClick={handlePost} disabled={!text.trim()} style={{
              marginLeft: "auto",
              background: text.trim() ? "linear-gradient(90deg, #7c3aed, #a855f7)" : "#1e293b",
              border: "none", color: text.trim() ? "#fff" : "#374151",
              padding: "8px 22px", borderRadius: 20, cursor: text.trim() ? "pointer" : "default",
              fontWeight: 700, fontSize: 13,
            }}>Publicar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ activeTab, onTabChange }) {
  const tabs = [
    { id: "feed", icon: "⬡", label: "Inicio" },
    { id: "explore", icon: "◎", label: "Explorar" },
    { id: "notifications", icon: "◈", label: "Notifs" },
    { id: "profile", icon: "◉", label: "Perfil" },
  ];
  return (
    <div style={{ width: 220, background: "#0d0d1a", borderRight: "1px solid #ffffff0a", display: "flex", flexDirection: "column", padding: "28px 16px", gap: 4, flexShrink: 0 }}>
      <div style={{ marginBottom: 32, paddingLeft: 12 }}>
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: -1, background: "linear-gradient(90deg, #a78bfa, #e879f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>nexus</div>
        <div style={{ color: "#334155", fontSize: 11, letterSpacing: 3, marginTop: 1 }}>SOCIAL</div>
      </div>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onTabChange(t.id)} style={{
          display: "flex", alignItems: "center", gap: 12,
          background: activeTab === t.id ? "linear-gradient(90deg, #a78bfa22, transparent)" : "transparent",
          border: "none", borderLeft: activeTab === t.id ? "2px solid #a78bfa" : "2px solid transparent",
          color: activeTab === t.id ? "#e2e8f0" : "#475569",
          padding: "12px 14px", borderRadius: "0 12px 12px 0", cursor: "pointer",
          fontSize: 14, fontWeight: activeTab === t.id ? 700 : 500, textAlign: "left", width: "100%",
        }}>
          <span style={{ fontSize: 18 }}>{t.icon}</span>{t.label}
        </button>
      ))}
      <div style={{ marginTop: "auto", borderTop: "1px solid #ffffff08", paddingTop: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px" }}>
          <Avatar user={ME} size={36} />
          <div>
            <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>Tú</div>
            <div style={{ color: "#475569", fontSize: 11 }}>@yo</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExplorePage() {
  const trending = [
    { tag: "diseño", posts: 1243, color: "#38bdf8" },
    { tag: "IA2026", posts: 8921, color: "#e879f9" },
    { tag: "escritura", posts: 532, color: "#fb923c" },
    { tag: "música", posts: 2100, color: "#4ade80" },
    { tag: "foto", posts: 3456, color: "#f43f5e" },
  ];
  return (
    <div>
      <h2 style={{ color: "#e2e8f0", fontSize: 20, fontWeight: 800, marginBottom: 20 }}>Tendencias</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {trending.map(t => (
          <div key={t.tag} style={{ background: `linear-gradient(135deg, ${t.color}15, #1a1a2e)`, border: `1px solid ${t.color}33`, borderRadius: 16, padding: "20px 18px", cursor: "pointer" }}>
            <div style={{ color: t.color, fontSize: 20, fontWeight: 900, marginBottom: 4 }}>#{t.tag}</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>{t.posts.toLocaleString()} posts</div>
          </div>
        ))}
      </div>
      <h2 style={{ color: "#e2e8f0", fontSize: 20, fontWeight: 800, margin: "28px 0 16px" }}>Personas sugeridas</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {USERS.map(u => (
          <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 12, background: "#1a1a2e", border: "1px solid #ffffff0a", borderRadius: 14, padding: "14px 16px" }}>
            <Avatar user={u} size={44} />
            <div style={{ flex: 1 }}>
              <div style={{ color: "#f1f5f9", fontWeight: 700 }}>{u.name}</div>
              <div style={{ color: "#475569", fontSize: 12 }}>{u.handle} · {u.followers.toLocaleString()} seguidores</div>
              <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>{u.bio}</div>
            </div>
            <button style={{ background: "linear-gradient(90deg, #7c3aed, #a855f7)", border: "none", color: "#fff", padding: "7px 16px", borderRadius: 20, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Seguir</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationsPage() {
  const notifs = [
    { icon: "♥", text: "A Valentina Cruz le gustó tu publicación", time: "hace 1m", color: "#f43f5e", user: USERS[2] },
    { icon: "💬", text: "Mateo Silva comentó en tu hilo", time: "hace 5m", color: "#38bdf8", user: USERS[1] },
    { icon: "↗", text: "Andrés Mora compartió algo que te puede gustar", time: "hace 12m", color: "#4ade80", user: USERS[3] },
    { icon: "◉", text: "Luna Reyes comenzó a seguirte", time: "hace 1h", color: "#a78bfa", user: USERS[0] },
  ];
  return (
    <div>
      <h2 style={{ color: "#e2e8f0", fontSize: 20, fontWeight: 800, marginBottom: 20 }}>Notificaciones</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {notifs.map((n, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, background: "#1a1a2e", border: "1px solid #ffffff0a", borderRadius: 14, padding: "14px 16px" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${n.color}22`, border: `1px solid ${n.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{n.icon}</div>
            <Avatar user={n.user} size={36} />
            <div style={{ flex: 1 }}>
              <div style={{ color: "#cbd5e1", fontSize: 13 }}>{n.text}</div>
              <div style={{ color: "#334155", fontSize: 11, marginTop: 2 }}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #a78bfa22, #e879f922, #1a1a2e)", border: "1px solid #ffffff0a", borderRadius: 20, padding: "32px 24px", marginBottom: 20, textAlign: "center" }}>
        <Avatar user={ME} size={80} />
        <div style={{ marginTop: 16 }}>
          <div style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800 }}>Tu perfil</div>
          <div style={{ color: "#a78bfa", fontSize: 14 }}>@yo</div>
          <div style={{ color: "#64748b", fontSize: 13, marginTop: 6 }}>Nuevo en nexus 👋</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 20 }}>
          {[["Publicaciones","12"],["Seguidores","1.2K"],["Siguiendo","87"]].map(([l,v]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ color: "#e2e8f0", fontSize: 20, fontWeight: 800 }}>{v}</div>
              <div style={{ color: "#475569", fontSize: 12 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#1a1a2e", border: "1px solid #ffffff0a", borderRadius: 20, padding: "24px", textAlign: "center", color: "#475569" }}>
        Tus publicaciones aparecerán aquí 📝
      </div>
    </div>
  );
}

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [tab, setTab] = useState("feed");
  const [nextId, setNextId] = useState(10);

  const handlePost = ({ text, tag }) => {
    setPosts([{ id: nextId, userId: -1, text, time: "ahora mismo", likes: 0, comments: 0, shares: 0, liked: false, tag }, ...posts]);
    setNextId(nextId + 1);
  };

  const handleLike = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));
  };

  const handleDelete = (id) => setPosts(posts.filter(p => p.id !== id));

  return (
    <div style={{ minHeight: "100vh", background: "#080812", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea::placeholder, input::placeholder { color: #334155; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 2px; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <Sidebar activeTab={tab} onTabChange={setTab} />

      <div style={{ flex: 1, display: "flex", justifyContent: "center", overflowY: "auto" }}>
        <div style={{ width: "100%", maxWidth: 640, padding: "28px 20px" }}>
          {tab === "feed" && (
            <>
              <div style={{ marginBottom: 24 }}>
                <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1, background: "linear-gradient(90deg, #a78bfa, #e879f9, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 4 }}>Inicio</h1>
                <p style={{ color: "#334155", fontSize: 13 }}>Tu red, tus voces.</p>
              </div>
              <ComposeBox onPost={handlePost} />
              {posts.map(post => <PostCard key={post.id} post={post} onLike={handleLike} onDelete={handleDelete} isOwn={post.userId === -1} />)}
            </>
          )}
          {tab === "explore" && <ExplorePage />}
          {tab === "notifications" && <NotificationsPage />}
          {tab === "profile" && <ProfilePage />}
        </div>
      </div>

      <div style={{ width: 260, padding: "28px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: "#1a1a2e", border: "1px solid #ffffff0a", borderRadius: 18, padding: 18 }}>
          <div style={{ color: "#a78bfa", fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: 1 }}>QUIÉNES SEGUIR</div>
          {USERS.slice(0, 3).map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <Avatar user={u} size={34} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name}</div>
                <div style={{ color: "#475569", fontSize: 11 }}>{u.handle}</div>
              </div>
              <button style={{ background: "transparent", border: "1px solid #a78bfa55", color: "#a78bfa", padding: "4px 10px", borderRadius: 16, cursor: "pointer", fontSize: 11, fontWeight: 600 }}>+</button>
            </div>
          ))}
        </div>
        <div style={{ background: "#1a1a2e", border: "1px solid #ffffff0a", borderRadius: 18, padding: 18 }}>
          <div style={{ color: "#a78bfa", fontWeight: 700, fontSize: 13, marginBottom: 12, letterSpacing: 1 }}>TENDENCIAS</div>
          {["#IA2026", "#diseño", "#escritura"].map((t, i) => (
            <div key={t} style={{ marginBottom: 10 }}>
              <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>{t}</div>
              <div style={{ color: "#334155", fontSize: 11 }}>{[8921, 1243, 532][i].toLocaleString()} posts</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
