import imagenEstadistica from "../assets/image.png";
import formasRepresentar from "../assets/formasrepresentar.png";
import ejemploclase from "./../assets/ejemploclase.png";
import tercerGrado from "./../assets/tercergrado.png";

function Tema1() {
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
                     Ecuaciones de tercer grado
                  </h1>
                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4 text-start">
                        <h5
                           className="card-title text-warning fw-bold mb-3"
                           style={{ color: "#ffc107" }}
                        >
                           ¿Qué es una ecuación de primer/tercer grado?
                        </h5>
                        <p className="fs-5">
                           Es una igualdad matemática donde el mayor exponente
                           de la incógnita (la x) es igual a tres (x³). Estas
                           ecuaciones pueden tener hasta{" "}
                           <strong>tres soluciones</strong> reales diferentes.
                        </p>
                        <p className="fs-5">
                           Su forma general completa se organiza así:
                        </p>
                        <div className="text-center my-3 bg-light p-3 rounded">
                           <h4
                              className="fw-bold mb-0"
                              style={{ color: "#800020" }}
                           >
                              ax³ + bx² + cx + d = 0
                           </h4>
                        </div>
                        <ul className="fs-6 text-muted ps-3">
                           <li>
                              <strong>a</strong> es el coeficiente cúbico
                              (obligatorio, no puede ser 0).
                           </li>
                           <li>
                              <strong>b</strong> es el coeficiente cuadrático.
                           </li>
                           <li>
                              <strong>c</strong> es el coeficiente lineal.
                           </li>
                           <li>
                              <strong>d</strong> es el término independiente.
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
                           ¿Cómo se resuelven?
                        </h5>

                        <p className="text-muted mb-4">
                           A diferencia de las de segundo grado, aquí no usamos
                           una única fórmula directa al principio. El secreto
                           está en <strong>reducir el grado</strong> de la
                           ecuación usando estos métodos:
                        </p>

                        <div className="d-inline-block text-start">
                           <ul className="mb-0 ps-3">
                              <li className="mb-3">
                                 <strong>1. Factor común (Si d = 0):</strong> Si
                                 la ecuación no tiene un número solo al final
                                 (por ejemplo: ax³ + bx² + cx = 0), puedes sacar
                                 una x hacia afuera:
                                 <br />
                                 <span className="text-muted ms-3">
                                    x · (ax² + bx + c) = 0
                                 </span>
                                 <br />
                                 Ahí ya tienes una solución (x = 0) y el resto
                                 lo resuelves con la fórmula de Bhaskara.
                              </li>
                              <li className="mb-3">
                                 <strong>2. Método de Ruffini:</strong> Si la
                                 ecuación está completa, buscamos los divisores
                                 del término independiente (<strong>d</strong>)
                                 y probamos divisiones sintéticas hasta
                                 encontrar una raíz que haga que el resto sea
                                 cero.
                              </li>
                              <li className="mb-0">
                                 <strong>3. Bhaskara final:</strong> Una vez que
                                 aplicas Ruffini con éxito, la ecuación baja
                                 automáticamente de tercer grado a una de
                                 **segundo grado** (ax² + bx + c = 0), lo que te
                                 permite usar la fórmula general para encontrar
                                 las dos soluciones que faltan.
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
                           src={tercerGrado}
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

export default Tema1;
