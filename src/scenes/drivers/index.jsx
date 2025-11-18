import { Box, Typography, useTheme } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { useState, useEffect } from "react";
import { tokens } from "../../hooks/theme";

const Drivers = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [drivers, setDrivers] = useState([]); // Estado para los drivers
  const [loading, setLoading] = useState(true); // Estado de carga

  useEffect(() => {
    // Función para obtener los drivers desde la API
    const fetchDrivers = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/drivers");
        const data = await response.json();
        setDrivers(data); // Actualizar el estado con los drivers obtenidos
      } catch (error) {
        console.error("Error al obtener los drivers:", error);
      } finally {
        setLoading(false); // Finalizar el estado de carga
      }
    };

    fetchDrivers();
  }, []);

  // Definir las columnas para el DataGrid
  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    { field: "modelo", headerName: "Modelo", flex: 1 },
    { field: "marca", headerName: "Marca", flex: 1 },
    {
      field: "limiteCapacidadM3",
      headerName: "Capacidad (m³)",
      flex: 1,
    },
    {
      field: "limiteCapacidadKg",
      headerName: "Capacidad (kg)",
      flex: 1,
    },
    { field: "costoActivacion", headerName: "Costo Activación (Q)", flex: 1 },
    { field: "rendimientoGalon", headerName: "Rendimiento (km/gal)", flex: 1 },
    {
      field: "direccion",
      headerName: "Dirección",
      flex: 1,
    },
    { field: "latitud", headerName: "Latitud", flex: 1 },
    { field: "longitud", headerName: "Longitud", flex: 1 },
    { field: "idTipoVehiculo", headerName: "ID Tipo Vehículo", flex: 1 },
    { field: "idEmpleado", headerName: "ID Empleado", flex: 1 },
    { field: "idTipoCombustible", headerName: "ID Tipo Combustible", flex: 1 },
    { field: "idEstado", headerName: "ID Estado", flex: 1 },
  ];

  return (
    <Box m="20px">
      <Header title="Drivers" subtitle="Listado de drivers" />
      <Box
        mt="40px"
        height="75vh"
        flex={1}
        sx={{
          "& .MuiDataGrid-root": {
            border: "none",
          },
          "& .MuiDataGrid-cell": {
            border: "none",
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[700],
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`,
          },
          "& .MuiDataGrid-iconSeparator": {
            color: colors.primary[100],
          },
        }}
      >
        <DataGrid
          rows={drivers} // Mostrar los drivers obtenidos de la API
          columns={columns}
          loading={loading} // Mostrar estado de carga mientras se obtienen los datos
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
          checkboxSelection
        />
      </Box>
    </Box>
  );
};

export default Drivers;