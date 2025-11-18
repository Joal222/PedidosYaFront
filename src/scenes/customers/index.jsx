import { Box, Typography, useTheme } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { useState, useEffect } from "react";
import { tokens } from "../../hooks/theme";

const Customers = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [customers, setCustomers] = useState([]); // Estado para los clientes
  const [loading, setLoading] = useState(true); // Estado de carga

  useEffect(() => {
    // Función para obtener los clientes desde la API
    const fetchCustomers = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/clientes");
        const data = await response.json();
        setCustomers(data); // Actualizar el estado con los clientes obtenidos
      } catch (error) {
        console.error("Error al obtener los clientes:", error);
      } finally {
        setLoading(false); // Finalizar el estado de carga
      }
    };

    fetchCustomers();
  }, []);

  const columns = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "firstName",
      headerName: "Nombre",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "lastName",
      headerName: "Apellido",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "telefono", headerName: "Teléfono", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "telefonoEmergencia",
      headerName: "Teléfono de Emergencia",
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Header title="Clientes" subtitle="Listado de clientes" />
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
          "& .name-column--cell": {
            color: colors.greenAccent[300],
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
          rows={customers} // Reemplazar los datos simulados con los datos de la API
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

export default Customers;