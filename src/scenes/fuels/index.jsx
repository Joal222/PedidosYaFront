import { Box, Button, Typography, useTheme, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { useState, useEffect } from "react";
import { tokens } from "../../hooks/theme";
import EditIcon from "@mui/icons-material/Edit";

const Fuels = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [fuels, setFuels] = useState([]); // Estado para los combustibles
  const [bitacora, setBitacora] = useState([]); // Estado para la bitácora
  const [loading, setLoading] = useState(true); // Estado de carga
  const [loadingBitacora, setLoadingBitacora] = useState(true); // Estado de carga para bitácora
  const [open, setOpen] = useState(false); // Estado para el diálogo de edición
  const [selectedFuel, setSelectedFuel] = useState(null); // Estado para el combustible seleccionado
  const [newPrice, setNewPrice] = useState(""); // Estado para el nuevo precio

  // Función para obtener los combustibles desde la API
  const fetchFuels = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/tipoCombustible");
      const data = await response.json();
      setFuels(data); // Actualizar el estado con los combustibles obtenidos
    } catch (error) {
      console.error("Error al obtener los combustibles:", error);
    } finally {
      setLoading(false); // Finalizar el estado de carga
    }
  };

  // Función para obtener la bitácora de cambios desde la API
  const fetchBitacora = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/bitacoraCombustibles");
      const data = await response.json();
      setBitacora(data); // Actualizar el estado con la bitácora obtenida
    } catch (error) {
      console.error("Error al obtener la bitácora:", error);
    } finally {
      setLoadingBitacora(false); // Finalizar el estado de carga
    }
  };

  useEffect(() => {
    fetchFuels();
    fetchBitacora();
  }, []);

  // Función para abrir el diálogo de edición
  const handleEditClick = (fuel) => {
    setSelectedFuel(fuel);
    setNewPrice(fuel.precio);
    setOpen(true);
  };

  // Función para cerrar el diálogo
  const handleClose = () => {
    setOpen(false);
    setSelectedFuel(null);
  };

  // Función para manejar la actualización del precio
  const handleUpdatePrice = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/tipoCombustible/${selectedFuel.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: selectedFuel.id,
          nombre: selectedFuel.nombre,
          precio: newPrice,
        }),
      });

      if (response.ok) {
        // Actualizar la lista de combustibles
        setFuels((prevFuels) =>
          prevFuels.map((fuel) =>
            fuel.id === selectedFuel.id ? { ...fuel, precio: newPrice } : fuel
          )
        );
        fetchBitacora(); // Refrescar la tabla de bitácora de precios después de la actualización
        handleClose(); // Cerrar el diálogo
      } else {
        console.error("Error al actualizar el precio");
      }
    } catch (error) {
      console.error("Error en la solicitud:", error);
    }
  };

  const fuelColumns = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "nombre",
      headerName: "Nombre del Combustible",
      flex: 2,
      cellClassName: "name-column--cell",
    },
    {
      field: "precio",
      headerName: "Precio (Q)",
      flex: 1,
      valueGetter: (params) => {
        const precio = parseFloat(params.row.precio);
        return isNaN(precio) ? "N/A" : `Q ${precio.toFixed(2)}`;
      }, // Mostrar precio en quetzales si es un número
    },
    {
      field: "acciones",
      headerName: "Acciones",
      flex: 1,
      renderCell: (params) => (
        <Button
          onClick={() => handleEditClick(params.row)}
          variant="contained"
          color="primary"
          startIcon={<EditIcon />}
        >
          Editar
        </Button>
      ),
    },
  ];

  const bitacoraColumns = [
    {
      field: "nombreTipoCombustible",
      headerName: "Nombre del Combustible",
      flex: 2,
    },
    {
      field: "precioAnterior",
      headerName: "Precio Anterior (Q)",
      flex: 1,
      valueGetter: (params) => `Q ${parseFloat(params.row.precioAnterior).toFixed(2)}`,
    },
    {
      field: "fechaActualizacion",
      headerName: "Fecha de Actualización",
      flex: 2,
      valueGetter: (params) => new Date(params.row.fechaActualizacion).toLocaleString(),
    },
  ];

  return (
    <Box m="20px">
      <Header title="Combustibles" subtitle="Listado de Combustibles y su Historial de Precios" />
      <Box
        mt="40px"
        height="35vh"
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
          rows={fuels} // Cargar los datos de combustibles obtenidos de la API
          columns={fuelColumns}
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

      <Box
        mt="40px"
        height="35vh"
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
        <Header title="Historial de Precios" subtitle="Registro de Actualizaciones de Precios de Combustibles" />
        <DataGrid
          rows={bitacora} // Cargar los datos de la bitácora obtenidos de la API
          columns={bitacoraColumns}
          loading={loadingBitacora} // Mostrar estado de carga mientras se obtienen los datos
          getRowId={(row) => `${row.nombreTipoCombustible}-${row.fechaActualizacion}`} // Generar id único usando el nombre y la fecha
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
        />
      </Box>

      {/* Diálogo para editar el precio */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Editar Precio del Combustible</DialogTitle>
        <DialogContent>
          <Typography>Nombre: {selectedFuel?.nombre}</Typography>
          <TextField
            label="Nuevo Precio"
            variant="filled"
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">Cancelar</Button>
          <Button onClick={handleUpdatePrice} color="primary">Guardar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Fuels;