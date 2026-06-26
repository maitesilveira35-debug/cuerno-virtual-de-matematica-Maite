import React from "react";

function Home() {
   return (
      <div
         className="container mt-5 px-3"
         style={{ maxWidth: "900px", paddingBottom: "50px" }}
      >
         <div className="text-center mb-5">
            <h1
               className="title titulo-principal shadow"
               style={{
                  backgroundColor: "rgb(255, 255, 255)",
                  padding: "10px 30px",
                  borderRadius: "15px",
                  display: "inline-block",
               }}
            >
               <i>Cuadernola virtual de Matemática</i>
            </h1>
            <br />
            <p
               className="lead mt-3 text-black d-inline-block px-4 py-2 rounded-pill shadow"
               style={{ backgroundColor: "rgb(253, 249, 249)" }}
            >
               Material interactivo con teoría, ejemplos y recursos visuales.
            </p>
         </div>
         <div className="card shadow border-0" style={{ borderRadius: "20px" }}>
            <div className="card-body text-center p-5">
               <h4
                  className="card-title fw-bold mb-4"
                  style={{ color: "#800020" }}
               >
                  <i>Información</i>
               </h4>
               <hr
                  style={{
                     maxWidth: "200px",
                     margin: "0 auto 30px auto",
                     borderTop: "2px solid #800020",
                  }}
               />

               <ul className="list-unstyled fs-5 text-start d-inline-block">
                  <li className="mb-3">
                     <strong>ESTUDIANTE:</strong> Maite Silveira
                  </li>
                  <li className="mb-3">
                     <strong>DOCENTE DE MATEMÁTICA:</strong> Made
                  </li>
                  <li>
                     <strong>DOCENTE DE PROGRAMACIÓN WEB:</strong> Nacho
                  </li>
               </ul>
            </div>
         </div>
      </div>
   );
}

export default Home;
