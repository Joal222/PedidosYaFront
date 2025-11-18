import React, { useState, useRef, useEffect } from "react";
import { GoogleMap, LoadScript, DirectionsService, DirectionsRenderer } from "@react-google-maps/api";
import { Box, Button, Typography, Grid, Alert, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";

const RouteMap = () => {
  const [waypoints, setWaypoints] = useState([]);
  const [optimizedWaypoints, setOptimizedWaypoints] = useState([]);
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [calculateRoute, setCalculateRoute] = useState(false); // Controlar cuándo calcular la ruta
  const [loadingDirections, setLoadingDirections] = useState(false); // Evitar múltiples cálculos
  const [error, setError] = useState(null);

  // Estilo para el contenedor del mapa
  const mapContainerStyle = {
    width: "100%", // Ajuste dinámico al tamaño del grid
    height: "100vh", // Ajuste del mapa para ocupar el alto completo de la pantalla
  };

  // Coordenadas iniciales (origen y destino)
  const initialCenter = {
    lat: 14.6349167, // Latitud inicial (Ciudad de Guatemala, Transportes Gonzalez)
    lng: -90.5094638,
  };

  const [map, setMap] = useState(null); // Mantener referencia del mapa

  // Función para obtener los waypoints almacenados en localStorage
  useEffect(() => {
    const storedWaypoints = localStorage.getItem('solverWaypoints');
    if (storedWaypoints) {
      setWaypoints(JSON.parse(storedWaypoints));
    } else {
      setError("No se encontraron waypoints almacenados.");
    }
  }, []);

  // Función para limpiar los waypoints del localStorage
  const clearWaypoints = () => {
    localStorage.removeItem('solverWaypoints'); // Eliminar los waypoints del localStorage
    setWaypoints([]); // Limpiar el estado
    setError(null); // Limpiar errores
  };

  // Función para calcular la ruta óptima
  const calculateOptimalRoute = () => {
    if (waypoints.length === 0) {
      setError("No se encontraron waypoints para calcular la ruta.");
      return;
    }

    setError(null);
    setCalculateRoute(true); // Activar el cálculo de la ruta solo una vez
    setLoadingDirections(true); // Marcar como cargando para evitar múltiples llamadas
  };

  return (
    <Grid container>
      {/* Parte izquierda más pequeña (3 de 12 columnas) */}
      <Grid item xs={12} md={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Route Map
        </Typography>

        {/* Mostrar tabla de waypoints */}
        {waypoints.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6">Waypoints agregados</Typography>
            <TableContainer component={Paper} sx={{ maxWidth: 400 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell align="center">#</TableCell>
                    <TableCell align="center">Latitud</TableCell>
                    <TableCell align="center">Longitud</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {waypoints.map((waypoint, index) => (
                    <TableRow key={index}>
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell align="center">{waypoint.location.lat}</TableCell>
                      <TableCell align="center">{waypoint.location.lng}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* Botón para calcular la ruta */}
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={calculateOptimalRoute}
            disabled={loadingDirections} // Deshabilitar el botón mientras carga
          >
            {loadingDirections ? "Calculando..." : "Calcular Ruta Óptima"}
          </Button>
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        </Box>

        {/* Botón para limpiar los waypoints */}
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="error"
            onClick={clearWaypoints}
          >
            Limpiar Waypoints
          </Button>
        </Box>
      </Grid>

      {/* Parte derecha más grande (9 de 12 columnas) */}
      <Grid item xs={12} md={9}>
        <LoadScript googleMapsApiKey="AIzaSyDovc6Tg3yNya8AFWbvOILz11d0P12o77M">
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={initialCenter} // Establecer un centro fijo al inicio
            zoom={10}
            onLoad={(mapInstance) => setMap(mapInstance)} // Obtener la referencia del mapa al cargar
          >
            {/* Solo se calculará la ruta cuando se haga clic en el botón */}
            {calculateRoute && !directionsResponse && (
              <DirectionsService
                options={{
                  origin: initialCenter, // El origen es initialCenter
                  destination: initialCenter, // El destino también es initialCenter
                  waypoints: waypoints, // Usar los waypoints almacenados en localStorage
                  travelMode: "DRIVING",
                  optimizeWaypoints: true, // Optimizar la ruta para la menor distancia
                }}
                callback={(response, status) => {
                  if (status === "OK") {
                    setDirectionsResponse(response);
                    setLoadingDirections(false); // Marcar como completado

                    // Obtener la secuencia optimizada de waypoints
                    const optimizedOrder = response.routes[0].waypoint_order.map(i => waypoints[i]);
                    setOptimizedWaypoints(optimizedOrder);

                    // Ajustar el mapa a la ruta calculada solo una vez
                    const bounds = new window.google.maps.LatLngBounds();
                    response.routes[0].legs.forEach(leg => {
                      bounds.extend(leg.start_location);
                      bounds.extend(leg.end_location);
                    });
                    map.fitBounds(bounds); // Ajustar el zoom al mostrar la ruta

                    setCalculateRoute(false); // Desactivar el cálculo de la ruta para evitar re-renderizados
                  } else {
                    setError("No se pudo calcular la ruta.");
                    setLoadingDirections(false); // Finalizar el estado de carga
                    setCalculateRoute(false); // Desactivar para evitar renderizado continuo
                  }
                }}
              />
            )}
            {directionsResponse && (
              <DirectionsRenderer directions={directionsResponse} />
            )}
          </GoogleMap>
        </LoadScript>
      </Grid>
    </Grid>
  );
};

export default RouteMap;