import { Box, Typography, useTheme } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../hooks/theme";
import { useState, useEffect } from "react";

const Products = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [products, setProducts] = useState([]); // Estado para los productos
  const [loading, setLoading] = useState(true); // Estado de carga

  useEffect(() => {
    // Función para obtener los productos desde la API
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/productos/get/listProductsAll");
        const data = await response.json();
        setProducts(data); // Actualizar el estado con los productos obtenidos
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      } finally {
        setLoading(false); // Finaliza el estado de carga
      }
    };

    fetchProducts();
  }, []);

  const columns = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "nombreProducto",
      headerName: "Nombre del Producto",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "descripcion",
      headerName: "Descripción",
      flex: 2,
    },
    {
      field: "precio",
      headerName: "Precio",
      flex: 1,
      renderCell: (params) => (
        <Typography color={colors.greenAccent[500]}>
          Q{params.row.precio}
        </Typography>
      ),
    },
    {
      field: "pesoKg",
      headerName: "Peso (Kg)",
      flex: 1,
    },
    {
      field: "dimensionM3",
      headerName: "Dimensión (M3)",
      flex: 1,
    },
    {
      field: "url",
      headerName: "Imagen",
      flex: 1,
      renderCell: (params) => (
        <img
          src={params.row.url}
          alt={params.row.nombreProducto}
          style={{ width: "50px", height: "50px", objectFit: "cover" }}
        />
      ),
    },
  ];

  return (
    <Box m="20px">
      <Header title="Productos" subtitle="Lista de productos" />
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
          rows={products} // Reemplazar los datos simulados con los productos de la API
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

export default Products;