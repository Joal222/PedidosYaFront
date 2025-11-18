import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Table, Button, Modal, Spin } from "antd";
import { AuthContext } from "../../../context/authContext"; // Importar el contexto de autenticación

const ConsultaPedido = () => {
  const [pedidos, setPedidos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [productos, setProductos] = useState([]);
  const [isLoadingPedidos, setIsLoadingPedidos] = useState(true); // Estado de carga para los pedidos
  const [isLoadingDetalles, setIsLoadingDetalles] = useState(false); // Estado de carga para los detalles de productos

  const { user } = useContext(AuthContext); // Obtener los datos del usuario autenticado

  // Obtener la lista de pedidos filtrados por idClientes
  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/pedido");
        const pedidosFiltrados = response.data.filter(
          (pedido) => pedido.idClientes === user.id // Filtrar los pedidos por idClientes
        );
        setPedidos(pedidosFiltrados); // Guardar solo los pedidos que pertenecen al usuario autenticado
      } catch (error) {
        console.error("Error fetching pedidos:", error);
      } finally {
        setIsLoadingPedidos(false); // Finalizar la carga de pedidos
      }
    };

    if (user && user.id) {
      fetchPedidos();
    }
  }, [user]);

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
      setIsLoadingDetalles(false); // Finalizar la carga de detalles de productos
    }
  };

  // Abrir el modal y obtener detalles del pedido seleccionado
  const showModal = async (pedido) => {
    setPedidoSeleccionado(pedido);
    setIsLoadingDetalles(true); // Iniciar la carga de detalles
    await fetchProductoDetalles(pedido.pedidoProductoList); // Obtener los detalles de los productos asociados
    setIsModalOpen(true);
  };

  // Cerrar el modal
  const handleCancel = () => {
    setIsModalOpen(false);
    setPedidoSeleccionado(null);
    setProductos([]); // Limpiar los productos cuando se cierra el modal
  };

  const columns = [
    {
      title: "ID Pedido",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Nombre quien recibe",
      dataIndex: "clientePedido",
      key: "clientePedido",
    },
    {
      title: "Fecha",
      dataIndex: "fechaCreacion",
      key: "fechaCreacion",
      render: (text) => {
        const date = new Date(text);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
      },
    },
    {
      title: "Estado",
      dataIndex: "idEstado",
      key: "idEstado",
    },
    {
      title: "Acción",
      key: "accion",
      render: (text, record) => (
        <Button type="primary" onClick={() => showModal(record)}>
          Ver
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: "50px" }}></div>
      <h1
        className="flex flex-wrap justify-center"
        style={{ textAlign: "center", fontWeight: "bold" }}
      >
        Consulta de Pedidos
      </h1>
      <div style={{ marginBottom: "30px" }}></div>

      {/* Mostrar indicador de carga mientras se obtienen los pedidos */}
      {isLoadingPedidos ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Spin size="large" />
        </div>
      ) : (
        <Table
          className="flex flex-wrap justify-center"
          dataSource={pedidos}
          columns={columns}
          rowKey="id"
        />
      )}

      {/* Modal para mostrar los detalles del pedido */}
      <Modal
        title={<div style={{ textAlign: "center" }}>Detalles del Pedido</div>}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
      >
        {isLoadingDetalles ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
            }}
          >
            <Spin size="large" />
          </div>
        ) : (
          pedidoSeleccionado && (
            <div>
              <p>
                <strong>ID Pedido:</strong> {pedidoSeleccionado.id}
              </p>
              <p>
                <strong>Cliente:</strong> {pedidoSeleccionado.clientePedido}
              </p>
              <p>
                <strong>ID Cliente:</strong> {pedidoSeleccionado.idClientes}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(
                  pedidoSeleccionado.fechaCreacion
                ).toLocaleDateString()}
              </p>
              <p>
                <strong>Dirección de Entrega:</strong>{" "}
                {pedidoSeleccionado.direccionEntrega}
              </p>
              <p>
                <strong>Latitud:</strong> {pedidoSeleccionado.latitud}
              </p>
              <p>
                <strong>Longitud:</strong> {pedidoSeleccionado.longitud}
              </p>
              <p>
                <strong>Estado:</strong> {pedidoSeleccionado.idEstado}
              </p>
              <div style={{ marginBottom: "20px" }}></div>
              <h3 style={{ fontWeight: "bold", textAlign: "center" }}>
                Productos del Pedido:
              </h3>
              <ul>
                {productos.map((producto, index) => (
                  <li key={index}>
                    <p>
                      <strong>Nombre:</strong> {producto.nombreProducto}
                    </p>
                    <p>
                      <strong>Descripción:</strong> {producto.descripcion}
                    </p>
                    <p>
                      <strong>Precio:</strong> Q.
                      {producto.precio.toLocaleString("es-GT", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p>
                      <strong>Cantidad:</strong> {producto.cantidad}
                    </p>
                    <p>
                      <strong>Subtotal:</strong> Q.
                      {(producto.precio * producto.cantidad).toLocaleString(
                        "es-GT",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Cálculo del total */}
              <h3 style={{ textAlign: "right", fontWeight: "bold" }}>
                Total: Q.
                {productos
                  .reduce(
                    (total, producto) =>
                      total + producto.precio * producto.cantidad,
                    0
                  )
                  .toLocaleString("es-GT", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
              </h3>
            </div>
          )
        )}
      </Modal>
    </div>
  );
};

export default ConsultaPedido;