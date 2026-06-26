import { Link } from "react-router-dom";

function Navbar() {
   return (
      <nav
         className="navbar navbar-expand-lg navbar-dark p-3"
         style={{ backgroundColor: "#800020", width: "100%" }}
      >
         <div className="container-fluid d-flex align-items-center justify-content-between">
            <Link className="navbar-brand mb-0" to="/">
               <h1 className="fs-2 mb-0 text-white">
                  <i>Notebook Matemática</i>
               </h1>
            </Link>

            <div className="navbar-nav d-flex flex-row flex-nowrap align-items-center">
               <Link className="nav-link mx-2" to="/">
                  <i>Inicio</i>
               </Link>
               <Link className="nav-link mx-2" to="/tema1">
                  <i>Estadística</i>
               </Link>
               <Link className="nav-link mx-2" to="/tema2">
                  <i>Ecuaciones 1° 2°</i>
               </Link>
               <Link className="nav-link mx-2" to="/tema3">
                  <i>Ecuaciones 3°</i>
               </Link>

               <Link className="nav-link mx-2" to="/tema4">
                  <i>Factorial</i>
               </Link>
               <Link className="nav-link mx-2" to="/tema5">
                  <i>Ec. Racionales</i>
               </Link>
               <Link className="nav-link mx-2" to="/tema6">
                  <i>Inec. Racionales</i>
               </Link>
            <Link className="nav-link" to="/tema7">
  GeoGebra
</Link>
            </div>
         </div>
      </nav>
   );
}

export default Navbar;
