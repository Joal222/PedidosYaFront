import { useEffect, useState } from "react";
import { Box, Typography, useTheme, Button, Modal, Backdrop } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../hooks/theme";
import axios from "axios";
import { Spin } from "antd";

const Orders = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Estados
  const [pedidos, setPedidos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [productos, setProductos] = useState([]);
  const [isLoadingPedidos, setIsLoadingPedidos] = useState(true);
  const [isLoadingDetalles, setIsLoadingDetalles] = useState(false);

  // Obtener la lista de pedidos
  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/pedido");
        setPedidos(response.data);
      } catch (error) {
        console.error("Error fetching pedidos:", error);
      } finally {
        setIsLoadingPedidos(false);
      }
    };

    fetchPedidos();
  }, []);

  // Obtener detalles de productos por idProducto
  const fetchProductoDetalles = async (pedidoProductoList) => {
    try {
      const detallesProductos = await Promise.all(
        pedidoProductoList.map(async (producto) => {
          const response = await axios.get(
            `http://localhost:8080/api/productos/get/productById/${producto.idProducto}`
          );
          return {
            ...response.data,
            cantidad: producto.cantidad, // Agregar la cantidad del producto del pedido
          };
        })
      );
      setProductos(detallesProductos);
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setIsLoadingDetalles(false);
    }
  };

  // Abrir modal con detalles del pedido seleccionado
  const showModal = async (pedido) => {
    setPedidoSeleccionado(pedido);
    setIsLoadingDetalles(true);
    await fetchProductoDetalles(pedido.pedidoProductoList);
    setIsModalOpen(true);
  };

  // Cerrar el modal
  const handleCancel = () => {
    setIsModalOpen(false);
    setPedidoSeleccionado(null);
    setProductos([]);
  };

  // Definir las columnas del DataGrid
  const columns = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "clientePedido",
      headerName: "Nombre Cliente",
      flex: 1,
    },
    {
      field: "fechaCreacion",
      headerName: "Fecha",
      flex: 1,
      renderCell: (params) => {
        const date = new Date(params.row.fechaCreacion);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
      },
    },
    {
      field: "idEstado",
      headerName: "Estado",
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

  return (
    <Box m="20px">
      <Header title="PEDIDOS" subtitle="Lista de Pedidos" />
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
        {/* Mostrar indicador de carga mientras se obtienen los pedidos */}
        {isLoadingPedidos ? (
          <Box display="flex" justifyContent="center" alignItems="center">
            <Spin size="large" />
          </Box>
        ) : (
          <DataGrid
            rows={pedidos}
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

      {/* Modal para mostrar los detalles del pedido */}
      <Modal
        open={isModalOpen}
        onClose={handleCancel}
       /*  BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          style: { backgroundColor: "rgba(0, 0, 0, 0.5)" }, // Fondo oscuro semitransparente
        }} */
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
          {isLoadingDetalles ? (
            <Box display="flex" justifyContent="center" alignItems="center" height="200px">
              <Spin size="large" />
            </Box>
          ) : (
            pedidoSeleccionado && (
              <Box>
                <Typography variant="h6">Detalles del Pedido</Typography>
                <Typography><strong>ID Pedido:</strong> {pedidoSeleccionado.id}</Typography>
                <Typography><strong>Cliente:</strong> {pedidoSeleccionado.clientePedido}</Typography>
                <Typography><strong>ID Cliente:</strong> {pedidoSeleccionado.idClientes}</Typography>
                <Typography><strong>Fecha:</strong> {new Date(pedidoSeleccionado.fechaCreacion).toLocaleDateString()}</Typography>
                <Typography><strong>Dirección de Entrega:</strong> {pedidoSeleccionado.direccionEntrega}</Typography>
                <Typography><strong>Latitud:</strong> {pedidoSeleccionado.latitud}</Typography>
                <Typography><strong>Longitud:</strong> {pedidoSeleccionado.longitud}</Typography>
                <Typography><strong>Estado:</strong> {pedidoSeleccionado.idEstado}</Typography>

                <Typography variant="h6" mt="20px">Productos del Pedido:</Typography>
                <ul>
                  {productos.map((producto, index) => (
                    <li key={index}>
                      <Typography><strong>Nombre:</strong> {producto.nombreProducto}</Typography>
                      <Typography><strong>Descripción:</strong> {producto.descripcion}</Typography>
                      <Typography><strong>Precio:</strong> Q.{producto.precio.toFixed(2)}</Typography>
                      <Typography><strong>Cantidad:</strong> {producto.cantidad}</Typography>
                      <Typography><strong>Subtotal:</strong> Q.{(producto.precio * producto.cantidad).toFixed(2)}</Typography>
                    </li>
                  ))}
                </ul>

                <Typography variant="h6" align="right">
                  Total: Q.
                  {productos
                    .reduce(
                      (total, producto) => total + producto.precio * producto.cantidad,
                      0
                    )
                    .toFixed(2)}
                </Typography>
              </Box>
            )
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Orders;