"use client";

import { useState } from "react";
import NavBar from "../components/NavBar";
import Sidebar from "../components/Sidebar";
import PromptPanel from "../components/PromptPanel";
import ParameterPanel from "../components/ParameterPanel";
import PreviewPanel from "../components/PreviewPanel";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [negative, setNegative] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState("");

  const generate = () => {
    if (!prompt.trim()) {
      alert("Masukkan prompt terlebih dahulu!");
      return;
    }

    setLoading(true);
    setImage("");

    const imageUrl =
      "https://image.pollinations.ai/prompt/" +
      encodeURIComponent(prompt) +
      "?width=1024&height=1024&seed=" +
      Date.now();

    const img = new Image();

    img.onload = () => {
      setImage(imageUrl);
      setLoading(false);
    };

    img.onerror = () => {
      alert("Gagal membuat gambar");
      setLoading(false);
    };

    img.src = imageUrl;
  };

  return (
    <div style={styles.app}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <img
  src="/2d2f9a2f-37f6-4a75-aceb-8e12bc8111f5.png"
  alt="Initial-D"
  style={styles.logo}
/>

        <button style={styles.menu}>🏠 Home</button>
        <button style={styles.menu}>✨ Generate</button>
        <button style={styles.menu}>🖼 Gallery</button>
        <button style={styles.menu}>⭐ Models</button>
        <button style={styles.menu}>📦 LoRA</button>
        <button style={styles.menu}>⚙ Settings</button>
      </aside>

      {/* MAIN */}
      <main style={styles.main}>
        <NavBar />

        <div style={styles.workspace}>
          
          {/* LEFT */}
          <div style={styles.left}>
            <PromptPanel
              prompt={prompt}
              setPrompt={setPrompt}
              negative={negative}
              setNegative={setNegative}
              generate={generate}
              loading={loading}
            />

            <ParameterPanel />

              <button style={styles.generate} onClick={generate}>
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {/* RIGHT */}
          <div style={styles.right}>
            <PreviewPanel image={image} loading={loading} />
          </div>

        </div>
      </main>
    </div>
  );
}

/* STYLES */
const styles = {
  app: {
    display: "flex",
    background: "#0B0F19",
    height: "100vh",
    color: "#fff",
    fontFamily: "Arial",
  },

  sidebar: {
    width: 230,
    background: "#111827",
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  logo: {
    marginBottom: 25,
  },

  menu: {
    background: "transparent",
    border: 0,
    color: "#fff",
    padding: 12,
    textAlign: "left",
    cursor: "pointer",
    borderRadius: 10,
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  workspace: {
    display: "flex",
    flex: 1,
  },

  left: {
    width: 430,
    padding: 20,
    overflowY: "auto",
  },

  right: {
    flex: 1,
    padding: 20,
  },

  card: {
    background: "#111827",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },

  textarea: {
    width: "100%",
    height: 120,
    background: "#1F2937",
    color: "#fff",
    padding: 10,
    border: "1px solid #333",
  },

  textareaSmall: {
    width: "100%",
    height: 80,
    background: "#1F2937",
    color: "#fff",
    padding: 10,
    border: "1px solid #333",
  },

  generate: {
    width: "100%",
    padding: 18,
    background: "#6D5DFC",
    color: "#fff",
    border: 0,
    borderRadius: 12,
    fontSize: 18,
    cursor: "pointer",
  },

preview:{
background:"#111827",
borderRadius:16,
height:"100%",
display:"flex",
alignItems:"center",
justifyContent:"center",
overflow:"hidden"
},

image:{
width:"100%",
height:"100%",
objectFit:"contain"
},

loading:{
fontSize:30
},

empty:{
fontSize:22,
color:"#666"
}

};