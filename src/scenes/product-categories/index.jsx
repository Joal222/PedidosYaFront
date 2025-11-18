import { Box, Typography, useTheme } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../hooks/theme";
import { useState, useEffect } from "react";

const ProductCategories = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [categories, setCategories] = useState([]); // Estado para las categorías
  const [loading, setLoading] = useState(true); // Estado de carga

  useEffect(() => {
    // Función para obtener las categorías desde la API
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/tipoProducto/cantidadProductos/byTipoProducto");
        const data = await response.json();
        setCategories(data); // Actualizar el estado con las categorías obtenidas
      } catch (error) {
        console.error("Error al obtener las categorías:", error);
      } finally {
        setLoading(false); // Finaliza el estado de carga
      }
    };

    fetchCategories();
  }, []);

  const columns = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "nombre",
      headerName: "Nombre",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "estado",
      headerName: "Estado",
      flex: 1,
      renderCell: (params) => (
        <Typography color={params.row.estado === 1 ? colors.greenAccent[500] : colors.redAccent[500]}>
          {params.row.estado === 1 ? "Activo" : "Inactivo"}
        </Typography>
      ),
    },
    {
      field: "cantidadProductos",
      headerName: "Cantidad de Productos",
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Header title="Categorias de Productos (Tipos de Productos)" subtitle="Lista de tipo de productos" />
      <Box
        mt="40px"
        height="75vh"
        maxWidth="100%"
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
          rows={categories} // Reemplazar los datos simulados con los datos de la API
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

export default ProductCategories;