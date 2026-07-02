"use client";

export default function Navbar() {
  return (
    <header style={styles.navbar}>
      <div style={styles.left}>
        <input
          type="text"
          placeholder="Search model, LoRA, Creator..."
          style={styles.search}
        />
      </div>

      <div style={styles.right}>
        <button style={styles.create}>✨ Create</button>

        <button style={styles.icon}>🔔</button>
        <button style={styles.icon}>💬</button>
        <button style={styles.icon}>⚙</button>

        <img
          src="https://i.pravatar.cc/40"
          alt="avatar"
          style={styles.avatar}
        />
      </div>
    </header>
  );
}

const styles = {
  navbar: {
    height: 70,
    background: "#0E1420",
    borderBottom: "1px solid #202734",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 25px",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: 15,
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },

  search: {
    width: 420,
    height: 42,
    borderRadius: 10,
    border: "1px solid #2b3548",
    background: "#151D2D",
    color: "white",
    padding: "0 15px",
    outline: "none",
    fontSize: 15,
  },

  create: {
    background: "#6D5DFC",
    color: "white",
    border: "none",
    borderRadius: 10,
    padding: "10px 18px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  icon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    border: "1px solid #2b3548",
    background: "#151D2D",
    color: "white",
    cursor: "pointer",
    fontSize: 18,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #6D5DFC",
  },
};