import { useEffect, useState, useRef } from "react";
import { Box, Typography, useTheme, Button, Modal, Backdrop } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../hooks/theme";
import axios from "axios";
import { Spin } from "antd";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

const Suppliers = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Estados
  const [proveedores, setProveedores] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState(null);
  const [isLoadingProveedores, setIsLoadingProveedores] = useState(true);

  // Para el mapa de Google
  const mapRef = useRef(null);
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyDovc6Tg3yNya8AFWbvOILz11d0P12o77M", // Reemplaza con tu API key de Google Maps
  });

  // Obtener la lista de proveedores
  useEffect(() => {
    const fetchProveedores = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/proveedor/get/supplierAll");
        setProveedores(response.data);
      } catch (error) {
        console.error("Error fetching proveedores:", error);
      } finally {
        setIsLoadingProveedores(false);
      }
    };

    fetchProveedores();
  }, []);

  // Abrir modal con detalles del proveedor seleccionado
  const showModal = (proveedor) => {
    setProveedorSeleccionado(proveedor);
    setIsModalOpen(true);
  };

  // Cerrar el modal
  const handleCancel = () => {
    setIsModalOpen(false);
    setProveedorSeleccionado(null);
  };

  // Definir las columnas del DataGrid
  const columns = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "nombreComercial",
      headerName: "Nombre Comercial",
      flex: 1,
    },
    {
      field: "direccion",
      headerName: "Dirección",
      flex: 2,
    },
    {
      field: "pbx",
      headerName: "PBX",
      flex: 1,
    },
    {
      field: "horarioAtencion",
      headerName: "Horario Atención",
      flex: 1,
    },
    {
      field: "accion",
      headerName: "Acción",
      flex: 1,
      renderCell: (params) => (
        <Button
          variant="contained"
          color="primary"
          onClick={() => showModal(params.row)}
        >
          Ver Detalles
        </Button>
      ),
    },
  ];

  // Renderizar el mapa con la ubicación del proveedor seleccionado
  const renderMap = () => {
    if (!isLoaded || !proveedorSeleccionado) return <div>Cargando mapa...</div>;

    const { latitud, longitud } = proveedorSeleccionado;
    return (
      <GoogleMap
        ref={mapRef}
        mapContainerStyle={{ width: "100%", height: "200px" }}
        center={{ lat: parseFloat(latitud), lng: parseFloat(longitud) }}
        zoom={15}
      >
        <Marker position={{ lat: parseFloat(latitud), lng: parseFloat(longitud) }} />
      </GoogleMap>
    );
  };

  return (
    <Box m="20px">
      <Header title="PROVEEDORES" subtitle="Lista de Proveedores" />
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
        {/* Mostrar indicador de carga mientras se obtienen los proveedores */}
        {isLoadingProveedores ? (
          <Box display="flex" justifyContent="center" alignItems="center">
            <Spin size="large" />
          </Box>
        ) : (
          <DataGrid
            rows={proveedores}
            columns={columns}
            rowKey="id"
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                },
              },
            }}
            checkboxSelection
          />
        )}
      </Box>

      {/* Modal para mostrar los detalles del proveedor */}
      <Modal
        open={isModalOpen}
        onClose={handleCancel}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          p="20px"
          bgcolor="background.paper"
          borderRadius="8px"
          width="500px"
          maxHeight="80vh"
          overflow="auto" // Habilitar scroll si el contenido es largo
        >
          {proveedorSeleccionado && (
            <Box>
              <Typography variant="h6">Detalles del Proveedor</Typography>
              <Typography><strong>ID Proveedor:</strong> {proveedorSeleccionado.id}</Typography>
              <Typography><strong>Nombre Comercial:</strong> {proveedorSeleccionado.nombreComercial}</Typography>
              <Typography><strong>Dirección:</strong> {proveedorSeleccionado.direccion}</Typography>
              <Typography><strong>Latitud:</strong> {proveedorSeleccionado.latitud}</Typography>
              <Typography><strong>Longitud:</strong> {proveedorSeleccionado.longitud}</Typography>
              <Typography><strong>Horario de Atención:</strong> {proveedorSeleccionado.horarioAtencion}</Typography>
              <Typography><strong>PBX:</strong> {proveedorSeleccionado.pbx}</Typography>

              {/* Mapa pequeño con la ubicación del proveedor */}
              <Box mt="20px">
                {renderMap()}
              </Box>
            </Box>
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Suppliers;