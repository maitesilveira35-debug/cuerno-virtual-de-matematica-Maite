import React from "react";

function Home() {
  return (
    <div
      className="container mt-4 px-3"
      style={{ maxWidth: "950px", paddingBottom: "50px" }}
    >
      <div className="text-center mb-5">
        <h1
          className="title titulo-principal"
          style={{
            backgroundColor: "#ffffff",
            color: "#212529",
            padding: "18px 40px",
            borderRadius: "20px",
            display: "inline-block",
            boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.15)",
            fontSize: "2.6rem",
            fontWeight: "800",
            borderBottom: "5px solid #800020" 
          }}
        >
          <i>Cuadernola virtual de Matemática</i>
        </h1>
        <br />
        <p
          className="lead mt-4 text-black d-inline-block px-4 py-2 rounded-pill"
          style={{ 
            backgroundColor: "#ffffff",
            boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.08)",
            fontSize: "1.1rem",
            fontWeight: "500",
            letterSpacing: "0.5px"
          }}
        >
          🌈 Material interactivo con teoría, ejemplos y recursos visuales. 🌈
        </p>
      </div>
      <div 
        className="border-0 text-center" 
        style={{ 
          borderRadius: "28px", 
          backgroundColor: "#ffffff",
          padding: "50px 40px",
          boxShadow: "0px 15px 35px rgba(0, 0, 0, 0.18)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "6px", backgroundColor: "#800020" }}></div>

        <h3 className="fw-bold mb-2" style={{ color: "#800020", letterSpacing: "2px", fontSize: "1.4rem" }}>
          Material visto en clase
        </h3>
        <p className="text-muted small mb-4">Cuaderno virtual de Matematica</p>
        
        <hr
          style={{
            maxWidth: "80px",
            margin: "0 auto 45px auto",
            borderTop: "3px solid #800020",
            opacity: "0.8"
          }}
        />
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div 
              className="info-card-hover"
              style={{
                backgroundColor: "#ffffff",
                padding: "25px 20px",
                borderRadius: "18px",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                height: "100%",
                boxShadow: "0 6px 15px rgba(0,0,0,0.03)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = "#800020";
                e.currentTarget.style.boxShadow = "0 10px 20px rgba(128,0,32,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.08)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.03)";
              }}
            >
              <div className="mb-3" style={{ fontSize: "1.8rem", filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.1))" }}>✒️</div>
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.8rem", letterSpacing: "1px", color: "#800020" }}>ALUMNA</h6>
              <p className="fs-5 fw-bold m-0" style={{ color: "#212529" }}>Maite Silveira</p>
            </div>
          </div>
          <div className="col-md-4">
            <div 
              style={{
                backgroundColor: "#ffffff",
                padding: "25px 20px",
                borderRadius: "18px",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                height: "100%",
                boxShadow: "0 6px 15px rgba(0,0,0,0.03)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = "#800020";
                e.currentTarget.style.boxShadow = "0 10px 20px rgba(128,0,32,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.08)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.03)";
              }}
            >
              <div className="mb-3" style={{ fontSize: "1.8rem", filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.1))" }}>📐</div>
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.8rem", letterSpacing: "1px", color: "#800020" }}>DOCENTE MATEMÁTICA</h6>
              <p className="fs-5 fw-bold m-0" style={{ color: "#212529" }}>Madee</p>
            </div>
          </div>

          <div className="col-md-4">
            <div 
              style={{
                backgroundColor: "#ffffff",
                padding: "25px 20px",
                borderRadius: "18px",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                height: "100%",
                boxShadow: "0 6px 15px rgba(0,0,0,0.03)",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = "#800020";
                e.currentTarget.style.boxShadow = "0 10px 20px rgba(128,0,32,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.08)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.03)";
              }}
            >
              <div className="mb-3" style={{ fontSize: "1.8rem", filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.1))" }}>💻</div>
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.8rem", letterSpacing: "1px", color: "#800020" }}>DESARROLLO WEB</h6>
              <p className="fs-5 fw-bold m-0" style={{ color: "#212529" }}>Nacho</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;