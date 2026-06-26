import imagenEstadistica from "../assets/image.png";
import formasRepresentar from "../assets/formasrepresentar.png";
import ejemploclase from "./../assets/ejemploclase.png";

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
                     Estadística
                  </h1>

                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title mb-4">
                           Representando "Estadística" mediante imágenes
                        </h5>
                        <img
                           src={imagenEstadistica}
                           className="img-fluid rounded"
                           alt="Estadística"
                           style={{
                              maxHeight: "400px",
                              border: "2px solid #800020",
                           }}
                        />
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  {/* Tarjeta de Ejemplo */}
                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px" }}
                  >
                     <div className="card-body p-4 text-start">
                        <h5 className="card-title text-primary fw-bold">
                           Definición
                        </h5>
                        <hr />
                        <p className="fs-5 fw-bold">
                           La estadística es la rama de las matemáticas que se
                           encarga de recolectar, organizar, analizar e
                           interpretar datos para obtener conclusiones válidas o
                           tomar decisiones frente a la incertidumbre.
                        </p>
                        <ul className="list-group list-group-flush"></ul>
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>
                  {/* Tarjeta de Imagen */}
                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title mb-4">
                           Formas de representar mediante estadística
                        </h5>
                        <img
                           src={formasRepresentar}
                           className="img-fluid rounded"
                           alt="Formas de representar"
                           style={{
                              maxHeight: "400px",
                              border: "2px solid #800020",
                           }}
                        />
                     </div>
                  </div>
                  <div style={{ height: "40px" }}></div>

                  <div
                     className="card shadow border-0"
                     style={{ borderRadius: "20px", marginBottom: "50px" }}
                  >
                     <div className="card-body p-4">
                        <h5 className="card-title mb-4">
                           Ejemplo de ejercicio hecho en clase
                        </h5>
                        <img
                           src={ejemploclase}
                           className="img-fluid rounded"
                           alt="ejemplo de ejercicio"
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
