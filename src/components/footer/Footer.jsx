import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#F9A17C', color: '#fff', padding: '20px', textAlign: 'center' }}>
      <p>&copy; 2024 Delivery YA. Todos los derechos reservados.</p>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        <li><a href="/#/quienes-somos" style={{ color: '#fff', textDecoration: 'none' }}>Quiénes Somos</a></li>
        <li><a href="/#/productos" style={{ color: '#fff', textDecoration: 'none' }}>Productos</a></li>
        <li><a href="/#/consultar-pedido" style={{ color: '#fff', textDecoration: 'none' }}>Consultar Pedido</a></li>
      </ul>
    </footer>
  );
};

export default Footer;