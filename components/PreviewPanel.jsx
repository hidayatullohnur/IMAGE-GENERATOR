"use client";

export default function PreviewPanel({ image, loading }) {
  return (
    <div style={styles.container}>
      {loading && (
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <h2>Generating...</h2>
        </div>
      )}

      {!loading && !image && (
        <div style={styles.empty}>
          <h2>No Image</h2>
          <p>Click Generate to create an image.</p>
        </div>
      )}

      {!loading && image && (
        <>
          <img
            src={image}
            alt="Generated"
            style={styles.image}
          />

          <div style={styles.toolbar}>
            <button style={styles.button}>⬇ Download</button>
            <button style={styles.button}>🔍 Zoom</button>
            <button style={styles.button}>❤ Favorite</button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    height: "100%",
    background: "#111827",
    borderRadius: 16,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    padding: 20
  },

  image: {
    width: "100%",
    maxWidth: 850,
    maxHeight: "80vh",
    objectFit: "contain",
    borderRadius: 12
  },

  toolbar: {
    display: "flex",
    gap: 12,
    marginTop: 20
  },

  button: {
    background: "#6D5DFC",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: 10,
    cursor: "pointer"
  },

  loading: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 20
  },

  spinner: {
    width: 60,
    height: 60,
    border: "6px solid #333",
    borderTop: "6px solid #6D5DFC",
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  },

  empty: {
    color: "#777",
    textAlign: "center"
  }
};