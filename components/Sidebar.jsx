"use client";

export default function Sidebar() {
  const menus = [
    { icon: "🏠", name: "Home" },
    { icon: "✨", name: "Generate" },
    { icon: "🖼", name: "Gallery" },
    { icon: "🤖", name: "Models" },
    { icon: "🎭", name: "LoRA" },
    { icon: "🎨", name: "Style" },
    { icon: "📜", name: "History" },
    { icon: "❤️", name: "Favorites" },
    { icon: "⚙", name: "Settings" },
  ];

  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logoBox}>
        <div style={styles.logoCircle}>T</div>

        <div>
          <div style={styles.logo}>TensorClone</div>
          <div style={styles.version}>v1.0</div>
        </div>
      </div>

      {/* Menu */}
      <div style={styles.menuArea}>
        {menus.map((item, index) => (
          <button
            key={index}
            style={styles.menu}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#1F2937")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <span style={styles.icon}>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        TensorClone AI
        <br />
        2026
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 240,
    background: "#0E1420",
    borderRight: "1px solid #222",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    color: "white",
    padding: 18,
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 30,
  },

  logoCircle: {
    width: 45,
    height: 45,
    borderRadius: 12,
    background: "#6D5DFC",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
    fontSize: 22,
  },

  logo: {
    fontWeight: "bold",
    fontSize: 18,
  },

  version: {
    color: "#888",
    fontSize: 12,
  },

  menuArea: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    flex: 1,
  },

  menu: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "13px 14px",
    borderRadius: 12,
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
    transition: "0.2s",
    fontSize: 15,
    textAlign: "left",
  },

  icon: {
    fontSize: 20,
    width: 22,
  },

  footer: {
    borderTop: "1px solid #222",
    paddingTop: 15,
    color: "#777",
    fontSize: 12,
    textAlign: "center",
  },
};