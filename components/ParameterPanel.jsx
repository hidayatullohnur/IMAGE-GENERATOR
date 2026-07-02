"use client";

export default function ParameterPanel() {
  return (
    <div style={styles.panel}>

      <h3 style={styles.title}>Generation Settings</h3>

      <div style={styles.group}>
        <label>Model</label>

        <select style={styles.select}>
          <option>Flux Dev</option>
          <option>Flux Schnell</option>
          <option>SDXL</option>
          <option>Juggernaut XL</option>
        </select>
      </div>

      <div style={styles.group}>
        <label>Image Size</label>

        <select style={styles.select}>
          <option>1024 × 1024</option>
          <option>768 × 1024</option>
          <option>1024 × 768</option>
          <option>1344 × 768</option>
        </select>
      </div>

      <div style={styles.group}>
        <label>Steps</label>

        <input
          type="range"
          min="10"
          max="50"
          defaultValue="28"
        />

        <span>28</span>
      </div>

      <div style={styles.group}>
        <label>CFG Scale</label>

        <input
          type="range"
          min="1"
          max="20"
          defaultValue="7"
        />

        <span>7</span>
      </div>

      <div style={styles.group}>
        <label>Seed</label>

        <input
          style={styles.input}
          placeholder="Random"
        />
      </div>

      <div style={styles.group}>
        <label>Sampler</label>

        <select style={styles.select}>
          <option>DPM++ 2M</option>
          <option>Euler</option>
          <option>Euler A</option>
          <option>UniPC</option>
        </select>
      </div>

    </div>
  );
}

const styles = {

panel:{
background:"#111827",
padding:20,
borderRadius:16,
marginTop:20
},

title:{
marginBottom:20
},

group:{
display:"flex",
flexDirection:"column",
marginBottom:18,
gap:8
},

select:{
height:42,
background:"#1F2937",
color:"white",
border:"1px solid #333",
borderRadius:10,
padding:"0 10px"
},

input:{
height:42,
background:"#1F2937",
color:"white",
border:"1px solid #333",
borderRadius:10,
padding:"0 10px"
}

};