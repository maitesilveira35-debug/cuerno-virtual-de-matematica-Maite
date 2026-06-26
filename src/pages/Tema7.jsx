import React from 'react';

function Tema7() {
  return (
    <div className="container mt-4 px-3" style={{ maxWidth: "950px", paddingBottom: "50px" }}>
      
      <div className="text-center mb-4">
        <h1
          className="title titulo-principal"
          style={{
            backgroundColor: "#ffffff",
            color: "#000000",
            padding: "12px 30px",
            borderRadius: "15px",
            display: "inline-block",
            boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.2)"
          }}
        >
          <i>Visualización interactiva de GeoGebra</i>
        </h1>
      </div>
      <div 
        style={{ 
          backgroundColor: "#ffffff", 
          borderRadius: "20px", 
          padding: "30px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.3)",
          width: "100%",
          display: "block"
        }}
      >
        <h4 className="fw-bold mb-4 text-center" style={{ color: "#800020" }}>
          <i>GeoGebra Estadísticas</i>
        </h4>
        <hr style={{ maxWidth: "200px", margin: "0 auto 30px auto", borderTop: "2px solid #800020" }} />
        
        <div className="table-responsive d-flex justify-content-center" style={{ borderRadius: "8px", overflow: "hidden" }}>
          <iframe
            src="https://www.geogebra.org/classic/n4m3yrbn?embed"
            width="800"
            height="600"
            allowFullScreen
            style={{ border: '1px solid #e4e4e4', borderRadius: '8px', maxWidth: "100%" }}
            frameBorder="0"
            title="GeoGebra Estadísticas"
          />
        </div>
      </div>

    </div>
  );
}

export default Tema7;