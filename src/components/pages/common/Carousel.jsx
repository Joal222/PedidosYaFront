import React from "react";
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // Importa los estilos del carrusel

function ImageCarousel() {
  return (
    <div className="container mx-auto mt-8 w-full max-w-2xl">
      {/* Título del carrusel */}
      <h2 className="text-3xl font-bold text-center mb-6">Nuestros Servicios de Entrega</h2>

      {/* Carrusel de imágenes */}
      <div className="rounded-lg overflow-hidden">
        <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
          <div>
            <img src="https://motoboys.appmotoboyja.com.br/imagens/onde-faz-servico-de-encomenda-expressa.jpg" alt="Entrega rápida" />
            <p className="legend">Entrega rápida a domicilio</p>
          </div>
          <div>
            <img src="https://www.nationwide.com/staticassets/CMO-1189AO_COVID-19_MakingDeliveries_tcm108-33787.png" alt="Seguridad en tus entregas" />
            <p className="legend">Seguridad en tus entregas</p>
          </div>
          <div>
            <img src="https://img.freepik.com/vector-gratis/diagrama-flujo-isometrico-envio-logistica-imagenes-aisladas-personas-vehiculos-transporte-ilustracion-cajas-paqueteria_1284-29115.jpg" alt="Amplia cobertura" />
            <p className="legend">Cobertura en toda la ciudad</p>
          </div>
        </Carousel>
      </div>
    </div>
  );
}

export default ImageCarousel;
