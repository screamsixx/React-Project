import React from 'react';
// 👇 CORRIGE ESTA LÍNEA 👇
import chems from '../../assets/images/nompuedeser.png';

export const Page404 = () => {
  return (
    <div className="page-wrap d-flex flex-row align-items-center mt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-12 text-center">
            <img src={chems} alt="logo" style={{ height: '200px', marginBottom: '20px' }} />
            
            <span className="display-1 d-block">404</span>
            
            <div className="mb-4 lead">
              La página que estás buscando no fue encontrada.
            </div>
            
            <a href="/" className="btn btn-link">
              Volver al Inicio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page404;
