import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  CardMedia,
  CircularProgress,
  Grid,
  Container,
  Button,
  Divider,
  useTheme,
} from "@mui/material";
import jsPDF from "jspdf"; // Importar jsPDF
import "jspdf-autotable"; // Para tablas automáticas

const Solver = () => {
  const theme = useTheme(); // Obtener el tema actual (claro u oscuro)
  const isDarkMode = theme.palette.mode === 'dark'; // Comprobar si es modo oscuro

  const [products, setProducts] = useState([]); // Estado para todos los productos
  const [solverResult, setSolverResult] = useState(null); // Estado para los resultados del solver
  const [loading, setLoading] = useState(true); // Estado de carga general
  const [loadingButtonId, setLoadingButtonId] = useState(null); // Estado para saber qué botón está calculando
  const [proveedores, setProveedores] = useState([]); // Estado para los proveedores

  // Array de colores para los botones
  const buttonColors = ['green', 'blue', 'orange', 'purple', 'red', 'teal'];

  // Función para obtener todos los productos desde el API
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/productos/get/listProductsAll");
      const data = await response.json();
      setProducts(data); // Guardar los productos en el estado
    } catch (error) {
      console.error("Error al obtener los productos:", error);
    } finally {
      setLoading(false); // Finalizar la carga
    }
  };

  // Función para obtener todos los proveedores
  const fetchProveedores = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/proveedor/get/supplierAll");
      const data = await response.json();
      setProveedores(data); // Guardar los proveedores en el estado
    } catch (error) {
      console.error("Error al obtener los proveedores:", error);
    }
  };

  // Función para obtener los detalles de un pedido por ID (usado para obtener latitud y longitud)
  const fetchPedidoDetails = async (pedidoId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/pedido/${pedidoId}`);
      const data = await response.json();
      return {
        latitud: data.latitud,
        longitud: data.longitud
      }; // Retornar latitud y longitud
    } catch (error) {
      console.error(`Error al obtener detalles del pedido ${pedidoId}:`, error);
      return null;
    }
  };

  // Función para ejecutar el Solver y obtener resultados por cada producto
  const handleExecuteSolver = async (productId) => {
    setLoadingButtonId(productId); // Establecer el ID del botón que está calculando
    try {
      const response = await fetch("http://localhost:8080/api/order-details/calculate-optimal-routes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productoId: productId }), // Enviar el ID del producto
      });

      if (response.ok) {
        const data = await response.json();
        setSolverResult(data); // Guardar los resultados del Solver en el estado

        // Procesar las asignaciones para obtener latitud y longitud de los pedidos
        const waypoints = [];
        for (const asignacion of data.asignaciones) {
          const pedidoDetails = await fetchPedidoDetails(asignacion.pedidoId);
          if (pedidoDetails) {
            waypoints.push({
              location: {
                lat: parseFloat(pedidoDetails.latitud),
                lng: parseFloat(pedidoDetails.longitud),
              },
              stopover: true,
            });
          }
        }

        // Almacenar los waypoints en el localStorage
        localStorage.setItem('solverWaypoints', JSON.stringify(waypoints));
        console.log('Waypoints almacenados:', waypoints);
      } else {
        console.error("Error al ejecutar Solver");
      }
    } catch (error) {
      console.error("Error al ejecutar Solver:", error);
    } finally {
      setLoadingButtonId(null); // Reiniciar el estado del botón que está calculando
    }
  };

  // Función para limpiar los resultados del solver y localStorage
  const handleClearSolverData = () => {
    setSolverResult(null);
    localStorage.removeItem('solverWaypoints');
    console.log('Datos del solver y waypoints eliminados');
  };

  // Ejecutar cuando el componente se monta
  useEffect(() => {
    const fetchData = async () => {
      await fetchProducts(); // Obtener todos los productos
      await fetchProveedores(); // Obtener todos los proveedores
    };
    fetchData();
  }, []);

  // Función para obtener el nombre comercial del proveedor usando su ID
  const getProveedorNombre = (proveedorId) => {
    const proveedor = proveedores.find((p) => p.id === proveedorId);
    return proveedor ? proveedor.nombreComercial : "Desconocido";
  };

  // Función para exportar el PDF
  const exportPDF = () => {
    const doc = new jsPDF();

    // Agregar el logo de la UMG
    const imgUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR4YvFZALqhd-Kl91Fgssmje1h1gJU8rJIgg&s'; // URL de la imagen
    const img = new Image();
    img.src = imgUrl;
    
    img.onload = function () {
      doc.addImage(img, 'PNG', 150, 10, 40, 30); // Posicionar el logo (x=150, y=10, ancho=50, alto=20)
      
      doc.setFontSize(16);
      doc.text("Resultados del Solver", 10, 10);

      if (solverResult) {
        // Agregar tabla de asignaciones
        doc.setFontSize(14);
        doc.text("Asignaciones:", 10, 40);

        const asignaciones = solverResult.asignaciones.map((asignacion) => [
          asignacion.pedidoId,
          getProveedorNombre(asignacion.proveedorId),
          asignacion.cantidadAsignada,
        ]);

        doc.autoTable({
          head: [["Pedido ID", "Proveedor", "Cantidad Asignada"]],
          body: asignaciones,
          startY: 45,
        });

        // Agregar tabla de conductores asignados
        doc.text("Conductores Asignados:", 10, doc.autoTable.previous.finalY + 10);

        const conductores = solverResult.conductoresAsignados.map((conductor) => [
          conductor.driverId,
          conductor.marca,
          conductor.modeloVehiculo,
          `${conductor.limiteCapacidadKg}kg`,
          `Q.${conductor.costoActivacion}`,
        ]);

        doc.autoTable({
          head: [["Conductor ID", "Marca", "Modelo", "Capacidad", "Costo Activación"]],
          body: conductores,
          startY: doc.autoTable.previous.finalY + 15,
        });

        // Agregar el costo total del solver
        doc.text(`Costo Total: Q.${solverResult.costoTotal.toLocaleString('es-GT')}`, 10, doc.autoTable.previous.finalY + 30);

        doc.save("solver-resultados.pdf"); // Descargar el PDF
      }
    };
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    ); // Mostrar un spinner mientras se cargan los datos
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 0 }}>
      <Grid container spacing={1}>
        {/* Título sobre las tarjetas */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom align="left">
            PRODUCTOS QUE TIENEN PEDIDOS
          </Typography>
        </Grid>

        {/* Lado izquierdo: mostrar las tarjetas de todos los productos en 2 columnas */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            {products.map((product, index) => (
              <Grid item xs={6} key={product.id}>
                <Card sx={{ maxWidth: 200, boxShadow: 3, borderRadius: 2, bgcolor: isDarkMode ? "grey.800" : "white" }}>
                  <CardMedia
                    component="img"
                    height="150"
                    image={product.url} // URL de la imagen del producto
                    alt={product.nombreProducto}
                    sx={{ objectFit: "cover" }}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h6" component="div" color={isDarkMode ? "white" : "black"} noWrap>
                      {product.nombreProducto}
                    </Typography>
                    <Typography variant="body2" color={isDarkMode ? "grey.400" : "text.secondary"} noWrap>
                      {product.descripcion}
                    </Typography>
                    <Box mt={2}>
                      <Button
                        variant="contained"
                        sx={{ backgroundColor: buttonColors[index % buttonColors.length], color: 'white' }}
                        fullWidth
                        onClick={() => handleExecuteSolver(product.id)} // Ejecutar Solver al hacer clic
                        disabled={loadingButtonId === product.id} // Deshabilitar solo el botón que se está calculando
                      >
                        {loadingButtonId === product.id ? "Calculando..." : "Ejecutar Solver"}
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Lado derecho: mostrar los resultados del Solver */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: `1px solid ${isDarkMode ? "grey.700" : "#ccc"}`,
              borderRadius: 2,
              p: 2,
              backgroundColor: isDarkMode ? "grey.900" : '#f5f5f5',
              color: isDarkMode ? "white" : "black",
            }}
          >
            {solverResult ? (
              <Box sx={{ width: '100%' }}>
                <Typography variant="h5" gutterBottom align="center">
                  Resultados del Solver
                </Typography>

                <Divider sx={{ mb: 2 }} />

                {/* Mostrar asignaciones */}
                <Typography variant="h6" gutterBottom>
                  Asignaciones:
                </Typography>
                <Grid container spacing={2}>
                  {solverResult.asignaciones.map((asignacion, index) => (
                    <Grid item xs={12} key={index}>
                      <Card variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                        <Typography variant="subtitle1" gutterBottom>
                          Pedido ID: {asignacion.pedidoId}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Proveedor: {getProveedorNombre(asignacion.proveedorId)} <br />
                          Cantidad Asignada: {asignacion.cantidadAsignada}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                <Divider sx={{ my: 2 }} />

                {/* Mostrar costo total */}
                <Typography variant="h6">
                  Costo Total: <strong>Q.{solverResult.costoTotal.toLocaleString('es-GT')}</strong>
                </Typography>

                <Divider sx={{ my: 2 }} />

                {/* Mostrar conductores asignados */}
                <Typography variant="h6" gutterBottom>
                  Conductores Asignados:
                </Typography>
                <Grid container spacing={2}>
                  {solverResult.conductoresAsignados.map((conductor, index) => (
                    <Grid item xs={12} key={index}>
                      <Card variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                        <Typography variant="subtitle1" gutterBottom>
                          Conductor ID: {conductor.driverId}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Vehículo: {conductor.marca} {conductor.modeloVehiculo} <br />
                          Capacidad: {conductor.limiteCapacidadKg}kg <br />
                          Costo Activación: Q.{conductor.costoActivacion}
                        </Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                <Box mt={4} display="flex" justifyContent="center">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={exportPDF} // Exportar a PDF al hacer clic
                  >
                    Exportar Resultados a PDF
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={handleClearSolverData} // Limpiar resultados y localStorage
                    sx={{ ml: 2 }}
                  >
                    Limpiar Solver
                  </Button>
                </Box>
              </Box>
            ) : (
              <Typography variant="h6" color="text.secondary">
                {loadingButtonId ? "Calculando resultados..." : "Ejecute Solver para ver los resultados."
                }
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Solver;
