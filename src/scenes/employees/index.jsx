import { useEffect, useState } from "react";
import { Box, useTheme } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../hooks/theme";
import axios from "axios";
import { Spin } from "antd";

const Employees = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Estados
  const [empleados, setEmpleados] = useState([]);
  const [puestos, setPuestos] = useState([]);
  const [isLoadingEmpleados, setIsLoadingEmpleados] = useState(true);

  // Obtener la lista de empleados y puestos desde las APIs
  useEffect(() => {
    const fetchEmpleadosYPuestos = async () => {
      try {
        // Obtener empleados
        const empleadosResponse = await axios.get("http://localhost:8080/api/empleados");
        setEmpleados(empleadosResponse.data);

        // Obtener puestos
        const puestosResponse = await axios.get("http://localhost:8080/api/puesto");
        setPuestos(puestosResponse.data);
      } catch (error) {
        console.error("Error fetching empleados o puestos:", error);
      } finally {
        setIsLoadingEmpleados(false);
      }
    };

    fetchEmpleadosYPuestos();
  }, []);

  // Obtener la descripción del puesto a partir del idPuesto
  const getPuestoDescripcion = (idPuesto) => {
    const puesto = puestos.find((p) => p.id === idPuesto);
    return puesto ? puesto.descripcion : "Desconocido";
  };

  // Definir las columnas del DataGrid
  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    {
      field: "firstName",
      headerName: "Nombre",
      flex: 1,
    },
    {
      field: "lastName",
      headerName: "Apellido",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Correo",
      flex: 1,
    },
    {
      field: "telefono",
      headerName: "Teléfono",
      flex: 1,
    },
    {
      field: "direccion",
      headerName: "Dirección",
      flex: 1.5,
    },
    {
      field: "dpi",
      headerName: "DPI",
      flex: 1,
    },
    {
      field: "puestoDescripcion",
      headerName: "Puesto",
      flex: 1,
      valueGetter: (params) => getPuestoDescripcion(params.row.idPuesto), // Mostrar la descripción del puesto
    },
    {
      field: "idUser",
      headerName: "Usuario ID",
      flex: 0.5,
    },
  ];

  return (
    <Box m="20px">
      <Header title="EMPLEADOS" subtitle="Lista de Empleados" />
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
        {/* Mostrar indicador de carga mientras se obtienen los empleados */}
        {isLoadingEmpleados ? (
          <Box display="flex" justifyContent="center" alignItems="center">
            <Spin size="large" />
          </Box>
        ) : (
          <DataGrid
            rows={empleados}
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
    </Box>
  );
};

export default Employees;