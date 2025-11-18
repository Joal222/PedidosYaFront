import { Box, Button, TextField, useMediaQuery, Alert, Typography, Table, TableBody, TableCell, TableContainer, TableRow, Paper } from "@mui/material";
import { Header } from "../../components";
import { Formik } from "formik";
import * as yup from "yup";
import { useState, useEffect } from "react";

// Valores iniciales para el formulario
const initialValues = {
  nombre: "", // Campo para el nombre del combustible
  precio: 0,  // Campo para el precio del combustible
};

// Esquema de validación de Formik con Yup
const checkoutSchema = yup.object().shape({
  nombre: yup.string().required("required"),
  precio: yup.number().required("required").positive("El precio debe ser positivo"),
});

const FormFuels = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [message, setMessage] = useState(""); // Estado para los mensajes
  const [messageType, setMessageType] = useState(""); // Estado para el tipo de mensaje (éxito/error)
  const [fuels, setFuels] = useState([]); // Estado para los combustibles

  // Obtener los combustibles desde la API
  useEffect(() => {
    const fetchFuels = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/tipoCombustible");
        const data = await response.json();
        setFuels(data); // Guardar los combustibles obtenidos en el estado
      } catch (error) {
        console.error("Error al obtener los combustibles:", error);
      }
    };
    fetchFuels();
  }, []);

  const handleFormSubmit = async (values, actions) => {
    try {
      const response = await fetch("http://localhost:8080/api/tipoCombustible", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: values.nombre,
          precio: values.precio,
        }),
      });

      if (response.ok) {
        setMessage("Combustible creado exitosamente"); // Mostrar mensaje de éxito
        setMessageType("success");
        actions.resetForm({
          values: initialValues,
        });
        // Actualizar la lista de combustibles con el nuevo combustible
        const newFuel = await response.json();
        setFuels([...fuels, newFuel]);
      } else {
        setMessage("Error al crear el combustible"); // Mostrar mensaje de error
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Error en la conexión o solicitud"); // Mostrar mensaje de error
      setMessageType("error");
    }
  };

  return (
    <Box m="20px">
      <Header title="Registrar Combustible" subtitle="Crear un nuevo Combustible" />

      {/* Mostrar mensaje si existe */}
      {message && (
        <Alert severity={messageType} sx={{ mb: 2 }}>
          {message}
        </Alert>
      )}

      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={checkoutSchema}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap="30px"
              gridTemplateColumns="repeat(4, minmax(0, 1fr))"
              sx={{
                "& > div": {
                  gridColumn: isNonMobile ? undefined : "span 2",
                },
              }}
            >
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Nombre del Combustible"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.nombre}
                name="nombre"
                error={touched.nombre && !!errors.nombre}
                helperText={touched.nombre && errors.nombre}
                sx={{ gridColumn: "span 1" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Precio del Combustible"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.precio}
                name="precio"
                error={touched.precio && !!errors.precio}
                helperText={touched.precio && errors.precio}
                sx={{ gridColumn: "span 1" }}
              />
            </Box>
            <Box display="flex" justifyContent="left" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Crear Combustible
              </Button>
            </Box>
          </form>
        )}
      </Formik>

      {/* Mostrar tabla centrada de combustibles */}
      <Box mt="30px" display="flex" flexDirection="column" alignItems="center">
      <Header subtitle="Combustibles ya creados" />
        <TableContainer component={Paper} sx={{ width: "200px" }}>
          <Table size="small" aria-label="tabla de combustibles">
            <TableBody>
              {fuels.map((fuel) => (
                <TableRow key={fuel.id}>
                  <TableCell align="center">{fuel.nombre}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default FormFuels;