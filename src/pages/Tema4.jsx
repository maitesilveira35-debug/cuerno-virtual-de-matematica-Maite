import React from "react";
import descomp from "./../assets/descomp.png";
import descomp1 from "./../assets/descomp1.png";

function Tema4() {
   const fondoFactorial =
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAAQABAAD/2wCEAAkGBxMTEhUTExMWFRUXGBoYFxcYGBcXFxcXFxgXFxgXFxcYHSggGBolHRcXITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGhAQGy0lICUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/";

   return (
      <div
         style={{
            backgroundImage: `url("${fondoFactorial}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            minHeight: "100vh",
            width: "100%",
            paddingTop: "10px",
            paddingBottom: "40px",
         }}
      >
         <div className="container" style={{ maxWidth: "900px" }}>
            <div className="row justify-content-center">
               <div className="col-12 text-center">
                  <h1
                     className="titulo-principal mb-5 shadow"
                     style={{
                        backgroundColor: "rgba(255, 255, 255, 0.85)",
                        padding: "10px 30px",
                        borderRadius: "15px",
                        display: "inline-block",
                     }}
                  >
                     Descomposición Factorial
                  </h1>

                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-success fw-bold mb-3">
                           ¿Qué es la Descomposición Factorial?
                        </h5>
                        <p className="fs-5">
                           Factorizar un polinomio consiste en transformarlo en
                           una{" "}
                           <strong>
                              multiplicación de factores más simples
                           </strong>{" "}
                           (o polinomios de menor grado). Es el equivalente a
                           desarmar un número en sus números primos (como decir
                           que 6 es 2 x 3).
                        </p>
                        <p className="fs-5 mb-0">
                           Es una herramienta clave para encontrar las raíces de
                           una ecuación visualmente al toque
                        </p>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-primary fw-bold mb-4">
                           Métodos principales para factorizar
                        </h5>

                        <div className="mb-4">
                           <h6>
                              <strong>1. Factor Común</strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Se aplica cuando hay una letra o número que se
                              repite en TODOS los términos.
                              <br />
                              <span className="badge bg-light text-dark border mt-1 fs-6">
                                 Ejemplo: 2x² + 4x = 2x · (x + 2)
                              </span>
                           </p>
                        </div>

                        <div className="mb-4">
                           <h6>
                              <strong>2. Trinomio Cuadrado Perfecto</strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Cuando el polinomio viene de elevar un binomio al
                              cuadrado.
                              <br />
                              <span className="badge bg-light text-dark border mt-1 fs-6">
                                 Ejemplo: x² + 6x + 9 = (x + 3)²
                              </span>
                           </p>
                        </div>

                        <div className="mb-0">
                           <h6>
                              <strong>3. Diferencia de Cuadrados</strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Dos términos que se están restando y ambos tienen
                              raíz cuadrada exacta.
                              <br />
                              <span className="badge bg-light text-dark border mt-1 fs-6">
                                 Ejemplo: x² - 16 = (x - 4) · (x + 4)
                              </span>
                           </p>
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px" }}
                  >
                     <div className="card-body p-4 text-start">
                        <h5 className="card-title text-danger fw-bold">
                           Ejemplos de ejercicios hechos en clase
                        </h5>
                        <hr />
                        <img
                           src={descomp}
                           className="img-fluid rounded"
                           alt="descomp factorial"
                           style={{
                              maxHeight: "400px",
                              border: "2px solid #800020",
                           }}
                        />
                        <div style={{ height: "40px" }}></div>
                        <img
                           src={descomp1}
                           className="img-fluid rounded"
                           alt="descomp factorial1"
                           style={{
                              maxHeight: "400px",
                              border: "2px solid #800020",
                           }}
                        />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default Tema4;
