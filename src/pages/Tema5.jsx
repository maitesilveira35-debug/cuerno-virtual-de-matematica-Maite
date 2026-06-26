import React from "react";
import racional from "./../assets/racional.png";

function Tema5() {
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
                     Ecuaciones Racionales
                  </h1>
                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-primary fw-bold mb-3">
                           ¿Qué es una Ecuación Racional?
                        </h5>
                        <p className="fs-5">
                           Es una ecuación que contiene una o más expresiones
                           fraccionarias, donde la incógnita{" "}
                           <strong>x se encuentra en el denominador</strong>.
                        </p>
                        <p className="fs-5">Su forma general se ve algo así:</p>
                        <div className="text-center my-3 bg-light p-3 rounded d-inline-block w-100">
                           <h4
                              className="fw-bold mb-0"
                              style={{ color: "#800020" }}
                           >
                              P(x) / Q(x) = 0
                           </h4>
                        </div>
                        <p className="text-danger fw-bold mt-2">
                           ⚠️ El denominador (x) NUNCA puede ser igual a cero
                           (0), porque la división entre cero no existe en la
                           matemática.
                        </p>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0 text-center"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-success fw-bold mb-4">
                           ¿Cómo se resuelven?
                        </h5>

                        <div className="d-inline-block text-start">
                           <ul className="mb-0 ps-3">
                              <li className="mb-3">
                                 <strong>
                                    1. Encontrar el dominio (Valores
                                    prohibidos):
                                 </strong>{" "}
                                 Antes de empezar, fíjarnos qué números hacen
                                 que el denominador dé 0. Esos números quedan
                                 "prohibidos".
                              </li>
                              <li className="mb-3">
                                 <strong>
                                    2. Buscar el común denominador:
                                 </strong>{" "}
                                 Si tengo varias fracciones, busco el mínimo
                                 común múltiplo (m.c.m.) de los denominadores
                                 para poder juntar todo en una sola fracción.
                              </li>
                              <li className="mb-3">
                                 <strong>3. Despejar el numerador:</strong> Una
                                 vez que tengo la fracción igualada a cero,
                                 puedo "quitar" el denominador (pasa
                                 multiplicando al cero y desaparece), quedándome
                                 solo con la parte de arriba:{" "}
                                 <strong>P(x) = 0</strong>.
                              </li>
                              <li className="mb-0">
                                 <strong>4. Verificar la solución:</strong>{" "}
                                 Resuelves la ecuación resultante. Si el
                                 resultado te da uno de tus "valores prohibidos"
                                 del paso 1, esa solución **no es válida**.
                              </li>
                           </ul>
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0 text-start"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title text-dark fw-bold mb-3">
                           Ejemplo Visual
                        </h5>
                        <p className="mb-2">Dada la ecuación:</p>
                        <div className="bg-light p-3 rounded text-center fs-4 fw-bold mb-3">
                           3 / (x - 2) = 1
                        </div>
                        <p className="mb-1">
                           <strong>Paso 1:</strong> El valor prohibido es{" "}
                           <strong>x = 2</strong> (porque 2 - 2 = 0).
                        </p>
                        <p className="mb-1">
                           <strong>Paso 2 y 3:</strong> Pasamos el (x - 2)
                           multiplicando al otro lado:
                        </p>
                        <div className="ps-3 text-muted mb-2">
                           3 = 1 · (x - 2) <br />
                           3 = x - 2 <br />
                           3 + 2 = x <br />
                           <strong>x = 5</strong>
                        </div>
                        <p className="mb-0">
                           <strong>Paso 4:</strong> Como 5 no es el valor
                           prohibido (que era 2), la solución x = 5 es
                           totalmente válida
                        </p>
                     </div>
                     <div className="card-body p-4 text-start">
                        <h5 className="card-title text-danger fw-bold">
                           Ejemplos de ejercicios hechos en clase
                        </h5>
                        <hr />
                        <img
                           src={racional}
                           className="img-fluid rounded"
                           alt="racional"
                           style={{
                              maxHeight: "400px",
                              border: "2px solid #800020",
                           }}
                        />
                        <hr />
                        Pizarra virtual guardada (Excalidraw Whiteboard):
                        Untitled-2026-05-21-1810.excalidraw
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default Tema5;
