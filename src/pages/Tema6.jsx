import React from "react";
import inecuaciones from "./../assets/inecuaciones.jpeg";

function Tema6() {
   return (
      <div style={{ minHeight: "100vh", padding: "40px 10px" }}>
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
                     Inecuaciones Racionales
                  </h1>
                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-danger fw-bold mb-3">
                           ¿Qué es una Inecuación Racional?
                        </h5>
                        <p className="fs-5">
                           Es una desigualdad matemática donde la incógnita{" "}
                           <strong>x</strong> se encuentra en el denominador de
                           una fracción.
                        </p>
                        <p className="fs-5">
                           A diferencia de las ecuaciones, su solución no es un
                           punto fijo, sino un{" "}
                           <strong>conjunto de números o intervalo</strong> que
                           hace que la desigualdad sea verdadera.
                        </p>
                        <div className="text-center my-3 bg-light p-3 rounded w-100">
                           <h4
                              className="fw-bold mb-0"
                              style={{ color: "#800020" }}
                           >
                              P(x) / Q(x) ≥ 0
                           </h4>
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-primary fw-bold mb-4">
                           Pasos para resolverlas
                        </h5>

                        <div className="mb-3">
                           <h6>
                              <strong>1. Igualar a cero:</strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Pasa todos los términos a un lado de la
                              desigualdad para que del otro lado quede
                              únicamente el <strong>0</strong>.
                           </p>
                        </div>

                        <div className="mb-3">
                           <h6>
                              <strong>
                                 2. Hallar los raices y existencia:
                              </strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Encuentra las raíces del numerador (haciendo P(x)
                              = 0) y las raíces del denominador (haciendo Q(x) =
                              0).
                              <br />
                              <span className="text-danger fw-bold"></span> Las
                              raíces del denominador{" "}
                              <strong>SIEMPRE van abiertas</strong> (no se
                              incluyen) porque no se puede dividir entre cero.
                           </p>
                        </div>

                        <div className="mb-3">
                           <h6>
                              <strong>
                                 3. Tabla de Signos (o estudio de zonas):
                              </strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Ubica tus puntos críticos en una recta numérica.
                              Esto dividirá la recta en varias zonas. Elige un
                              número de cada zona para saber si esa región da un
                              resultado <strong>Positivo (+)</strong> o{" "}
                              <strong>Negativo (-)</strong>.
                           </p>
                        </div>

                        <div className="mb-0">
                           <h6>
                              <strong>
                                 4. Escribir el Intervalo Solución:
                              </strong>
                           </h6>
                           <p className="text-muted ps-3">
                              Si la inecuación te pedía los mayores que cero
                              (&gt; 0), tu solución serán las zonas positivas.
                              Si pedía los menores (&lt; 0), seleccionas las
                              zonas negativas.
                           </p>
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-success fw-bold mb-3">
                           Ejemplos de ejercicios hechos en clase
                        </h5>
                        <hr />
                        <img
                           src={inecuaciones}
                           className="img-fluid rounded"
                           alt="inecuaciones"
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

export default Tema6;
