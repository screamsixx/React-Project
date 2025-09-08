import React from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

export const Inicio = () => {
  const cardHeader = (iconClass) => (
    <div className="text-center p-3">
      <i className={`pi ${iconClass} fs-1 text-warning`}></i>
    </div>
  );

  return (
    <div className="container my-5">
      <div className="text-center p-5 mb-4 bg-light rounded-3">
        
        {/* 👇 AQUÍ ESTÁ EL CAMBIO. De 'display-4' a 'h1' 👇 */}
        <h1 className="h1 fw-bold">Bienvenido a CryptoResumen</h1>
        
        <p className="lead">
          Tu portal para el análisis y seguimiento de criptomonedas en tiempo real.
        </p>
        <hr className="my-4" />
        <p>Empieza a explorar las tendencias del mercado ahora mismo.</p>
        <Button 
          label="Empezar Ahora" 
          icon="pi pi-arrow-right" 
          iconPos="right" 
          className="p-button-warning" 
        />
      </div>

      {/* ... El resto del código de las tarjetas permanece igual ... */}
      <div className="text-center mt-5">
        <h2>Características Principales</h2>
        <p className="text-muted">Todo lo que necesitas en un solo lugar.</p>
      </div>
      <div className="row mt-4 g-4">
        <div className="col-lg-4 col-md-6">
          <Card 
            title="Datos en Tiempo Real" 
            header={cardHeader('pi-chart-line')}
            className="h-100"
          >
            <p className="m-0">
              Gráficos y precios actualizados al segundo para que no te pierdas ninguna oportunidad de mercado.
            </p>
          </Card>
        </div>
        <div className="col-lg-4 col-md-6">
          <Card 
            title="Gestión de Portafolio" 
            header={cardHeader('pi-wallet')}
            className="h-100"
          >
            <p className="m-0">
              Registra tus activos y sigue el rendimiento de tu inversión de forma clara y sencilla.
            </p>
          </Card>
        </div>
        <div className="col-lg-4 col-md-6">
          <Card 
            title="Noticias y Alertas" 
            header={cardHeader('pi-bell')}
            className="h-100"
          >
            <p className="m-0">
              Mantente informado con las últimas noticias del mundo cripto y configura alertas de precios.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Inicio;

