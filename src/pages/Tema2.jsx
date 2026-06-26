import imagenEstadistica from "../assets/image.png";
import formasRepresentar from "../assets/formasrepresentar.png";
import primerGrado from "../assets/primergrado.png";
import segundoGrado from "../assets/segundogrado.png";

function Tema2() {
   const fondoCocina =
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMWFRUXGBoYFxcXFxcaGBoeGhgXGBgYGhgZHSggGBolGxcXITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQGi0lHyUtLS0tLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAMIBAwMBIgACEQEDEQH/xAAbAAACAgMBAAAAAAAAAAAAAAAEBQMGAAECB//EAEYQAAIBAgQDBQQHBQYFBAMAAAECEQADBBIhMQVBURMiYXGBBjKRsSNCcqHB0fAUM1JikkNzgqLh8SRTVLLSFTSTw2ODo//EABkBAAMBAQEAAAAAAAAAAAAAAAIDBAEABf/EACYRAAICAgIBBQEAAwEAAAAAAAABAhEDMRIhQQQTMlFhInGRoVL/2gA==";

   return (
      <div
         style={{
            backgroundImage: `url("${fondoCocina}")`,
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
                     Ecuaciones de primer grado
                  </h1>

                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4 text-start">
                        <h5 className="card-title text-primary fw-bold mb-3">
                           ¿Qué es una ecuación de primer grado?
                        </h5>
                        <hr />
                        <p className="fs-5">
                           Es una igualdad matemática que tiene una o más
                           incógnitas (valores desconocidos que solemos
                           representar con la letra <strong>x</strong>).
                        </p>
                        <p className="fs-5">
                           Se les llama de <strong>"primer grado"</strong>{" "}
                           porque el exponente de la incógnita es uno (x^1 o
                           simplemente x), lo que significa que no está elevada
                           al cuadrado ni al cubo.
                        </p>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>

                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4 text-center">
                        <h5 className="card-title mb-4 text-success">
                           ¿Cómo se resuelven?
                        </h5>
                        <hr />
                        <p className="text-muted mb-3">
                           El objetivo principal es "despejar la x", es decir,
                           dejarla completamente sola de un lado del signo de
                           igual (=).
                        </p>

                        <div className="d-inline-block text-start">
                           <ul className="mb-0 ps-3">
                              <li className="mb-2">
                                 <strong>Agrupar términos:</strong> Se pasan
                                 todos los términos con x hacia un lado del
                                 igual y los números solos hacia el otro.
                              </li>
                              <li className="mb-2">
                                 <strong>Cambio de signo:</strong> Recuerda que
                                 al cruzar el signo =, los términos hacen la
                                 operación opuesta (lo que suma pasa restando,
                                 lo que resta pasa sumando).
                              </li>
                              <li className="mb-2">
                                 <strong>Despejar la incógnita:</strong> Si un
                                 número quedó multiplicando a la x, pasa al otro
                                 lado dividiendo a todo lo que esté ahí.
                              </li>
                           </ul>
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>

                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4 text-center">
                        <h5 className="card-title mb-4 text-warning">
                           Reglas de transición
                        </h5>
                        <hr />
                        <div className="d-inline-block text-start">
                           <p className="fw-bold mb-2">Ejemplos:</p>
                           <ul className="mb-0 ps-3">
                              <li className="mb-2">
                                 Primer Regla (lo que esta sumando pasa
                                 restando): X + 3 = 5 <br />X = 5 - 3 <br />X =
                                 2
                              </li>
                              <li className="mb-2">
                                 Segunda regla (si esta restando pasa sumando):{" "}
                                 X - 3 = 5 <br /> X = 5 + 3 <br /> X = 8
                              </li>
                              <li className="mb-0">
                                 Tercer regla (lo que esta multiplicando pasa
                                 dividiendo): 2x = 10 <br /> x = 10 / 2 <br /> x
                                 = 5
                              </li>
                              <li className="mb-0">
                                 Cuarta regla (lo que esta dividiendo pasa
                                 multiplicando): x / 2 = 4 <br /> x = 4 . 2
                              </li>
                           </ul>
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div>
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
                              src={primerGrado}
                              className="img-fluid rounded"
                              alt="ejercicio de primer grado"
                              style={{
                                 maxHeight: "400px",
                                 border: "2px solid #800020",
                              }}
                           />
                        </div>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4 text-start">
                        <h5 className="card-title text-danger fw-bold mb-3">
                           ¿Qué es una ecuación de segundo grado?
                        </h5>
                        <p className="fs-5">
                           También conocida como{" "}
                           <strong>ecuación cuadrática</strong>, es una igualdad
                           donde la incógnita (la x) está elevada al cuadrado
                           como máximo exponente (x^2).
                        </p>
                        <p className="fs-5">
                           Su forma completa y ordenada siempre se ve así:
                        </p>
                        <div className="text-center my-3 bg-light p-3 rounded">
                           <h4
                              className="fw-bold mb-0"
                              style={{ color: "#800020" }}
                           >
                              ax^2 + bx + c = 0
                           </h4>
                        </div>
                        <ul className="fs-6 text-muted ps-3">
                           <li>
                              <strong>a</strong> es el coeficiente cuadrático (y
                              nunca puede ser 0).
                           </li>
                           <li>
                              <strong>b</strong> es el coeficiente lineal.
                           </li>
                           <li>
                              <strong>c</strong> es el término independiente (el
                              número solo).
                           </li>
                        </ul>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4 text-center">
                        <h5 className="card-title text-primary fw-bold mb-4">
                           ¿Cómo se resuelven? — Fórmula General
                        </h5>

                        <p className="text-muted mb-4">
                           Para encontrar las dos posibles soluciones (x_1 y
                           x_2), usamos la clásica fórmula general o método de
                           Bhaskara:
                        </p>
                        <div
                           className="bg-light p-4 rounded d-inline-block mb-4 shadow-sm"
                           style={{ minWidth: "250px" }}
                        >
                           <div className="d-flex align-items-center justify-content-center fs-3 fw-bold">
                              <span
                                 className="me-2"
                                 style={{ color: "#800020" }}
                              >
                                 x =
                              </span>

                              <div className="d-inline-flex flex-column align-items-center">
                                 <span
                                    className="px-2 pb-1"
                                    style={{ borderBottom: "3px solid #333" }}
                                 >
                                    -b ± √b² - 4ac
                                 </span>

                                 <span className="pt-1">2a</span>
                              </div>
                           </div>
                        </div>

                        <div className="d-inline-block text-start mt-2">
                           <p className="fw-bold mb-2">
                              Pasos clave para tus ejercicios:
                           </p>
                           <ul className="mb-0 ps-3">
                              <li className="mb-2">
                                 <strong>Identificar:</strong> Antes de tocar la
                                 fórmula, anota cuánto valen <strong>a</strong>,{" "}
                                 <strong>b</strong> y <strong>c</strong> con sus
                                 respectivos signos (+ o -).
                              </li>
                              <li className="mb-2">
                                 <strong>El Discriminante (b² - 4ac):</strong>{" "}
                                 Lo que está adentro de la raíz te dice el
                                 futuro:
                                 <ul className="ps-3 mt-1 text-muted">
                                    <li>
                                       Si da positivo, vas a tener{" "}
                                       <strong>dos soluciones distintas</strong>
                                       .
                                    </li>
                                    <li>
                                       Si da cero, vas a tener{" "}
                                       <strong>una única solución</strong>.
                                    </li>
                                    <li>
                                       Si da negativo, la ecuación{" "}
                                       <strong>no tiene solución</strong> en los
                                       números reales.
                                    </li>
                                 </ul>
                              </li>
                              <li className="mb-0">
                                 <strong>Bifurcar (±):</strong> Al final,
                                 separas la cuenta en dos caminos: uno usando el
                                 más (+) y otro usando el menos (-).
                              </li>
                           </ul>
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
                           src={segundoGrado}
                           className="img-fluid rounded"
                           alt="ejercicio de primer grado"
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

export default Tema2;
