import React from 'react';

// NOTA: Asegúrate de tener una versión invertida/blanca de tu logo
// y de ajustar la ruta de importación correctamente.
import logoInverted from '../../assets/images/logo-inv.png'; 

// NOTA 2: Este código asume que tienes Font Awesome configurado en tu proyecto
// para que los iconos <i className="fa fa-..."> funcionen.

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5">
      <div className="container">
        {/* Fila superior con el slogan y las columnas principales */}
        <div className="row pb-4">
          {/* Slogan */}
          <div className="col-lg-12 text-center text-lg-start mb-4">
            <h2 className="text-warning">Let's build the perfect digital solution for you.</h2>
          </div>

          {/* Columna 1: Logo e Información de Contacto */}
          <div className="col-lg-4 col-md-6 mb-4">
            <img src={logoInverted} alt="Pascal Solutions Logo" className="mb-3" style={{ height: '40px' }} />
            <ul className="list-unstyled">
              <li className="d-flex align-items-center mb-2">
                <i className="fa fa-mobile-phone me-2"></i> +52 667 201 6415
              </li>
              <li className="d-flex align-items-center mb-2">
                <i className="fa fa-whatsapp me-2"></i> +52 667 201 6415
              </li>
              <li className="d-flex align-items-center">
                <i className="fa fa-envelope me-2"></i> ventas@pascalsolutions.com
              </li>
            </ul>
          </div>

          {/* Columna 2: Preguntas Frecuentes y Redes Sociales */}
          <div className="col-lg-4 col-md-6 mb-4">
            <p>Any questions? Visit our:</p>
            <a href="/preguntas-frecuentes" className="btn btn-outline-warning w-100">
              Frequently Asked Questions
            </a>
            <p className="mt-4">Connect with us through:</p>
            <div className="d-flex">
              <a href="https://www.facebook.com/PascalSolutions" target="_blank" className="text-light me-3 fs-4"><i className="fa fa-facebook-official"></i></a>
              <a href="https://whatsapp.com" target="_blank" className="text-light me-3 fs-4"><i className="fa fa-whatsapp"></i></a>
              <a href="https://www.instagram.com/PascalSolutions/" target="_blank" className="text-light me-3 fs-4"><i className="fa fa-instagram"></i></a>
              <a href="https://www.linkedin.com/company/PascalSolutions/" target="_blank" className="text-light me-3 fs-4"><i className="fa fa-linkedin"></i></a>
              <a href="https://www.youtube.com/" target="_blank" className="text-light me-3 fs-4"><i className="fa fa-youtube-play"></i></a>
              <a href="/contacto" className="text-light fs-4"><i className="fa fa-envelope-o"></i></a>
            </div>
          </div>
          
          {/* Puedes agregar una tercera columna aquí si lo necesitas */}

        </div>

        {/* Fila inferior para Copyright y links legales */}
        <div className="row">
          <div className="col-12 pt-3 border-top border-secondary text-center text-sm-start">
            <div className="d-flex flex-column flex-sm-row justify-content-between">
              <p className="small mb-2 mb-sm-0">&copy; {new Date().getFullYear()} Pascal Solutions. All rights reserved.</p>
              <ul className="list-inline mb-0">
                <li className="list-inline-item">
                  <a href="/docs/Pascal_terminos_y_condiciones.pdf" target="_blank" className="text-light small">Terms and Conditions</a>
                </li>
                <li className="list-inline-item ms-3">
                  <a href="/docs/Pascal_aviso_de_privacidad.pdf" target="_blank" className="text-light small">Privacy Policy</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
