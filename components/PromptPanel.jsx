"use client";

export default function PromptPanel({
  prompt,
  setPrompt,
  negative,
  setNegative,
  generate,
  loading
}) {
  return (
    <div style={styles.container}>

      <div style={styles.card}>
        <h3>Prompt</h3>

        <textarea
          style={styles.prompt}
          placeholder="Describe your image..."
          value={prompt}
          onChange={(e)=>setPrompt(e.target.value)}
        />
      </div>

      <div style={styles.card}>
        <h3>Negative Prompt</h3>

        <textarea
          style={styles.negative}
          placeholder="What should not appear..."
          value={negative}
          onChange={(e)=>setNegative(e.target.value)}
        />
      </div>

      <button
        style={styles.generate}
        onClick={generate}
      >
        {loading ? "Generating..." : "Generate Image"}
      </button>

    </div>
  );
}

const styles={

container:{
display:"flex",
flexDirection:"column",
gap:18
},

card:{
background:"#111827",
padding:18,
borderRadius:14
},

prompt:{
width:"100%",
height:180,
background:"#1F2937",
color:"white",
border:"1px solid #333",
padding:12,
borderRadius:10,
resize:"vertical",
outline:"none"
},

negative:{
width:"100%",
height:100,
background:"#1F2937",
color:"white",
border:"1px solid #333",
padding:12,
borderRadius:10,
resize:"vertical",
outline:"none"
},

generate:{
marginTop:10,
height:52,
background:"#6D5DFC",
color:"white",
border:"none",
borderRadius:12,
fontSize:16,
fontWeight:"bold",
cursor:"pointer"
}

};