import { Box, Button, TextField, useMediaQuery, Alert, Typography, Table, TableBody, TableCell, TableContainer, TableRow, Paper } from "@mui/material";
import { Header } from "../../components";
import { Formik } from "formik";
import * as yup from "yup";
import { useState, useEffect } from "react";

// Valores iniciales para el formulario
const initialValues = {
  nombre: "", // Campo para el nombre de la categoría
};

// Esquema de validación de Formik con Yup
const checkoutSchema = yup.object().shape({
  nombre: yup.string().required("El nombre de la categoría es obligatorio"),
});

const FormProductType = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [message, setMessage] = useState(""); // Estado para los mensajes
  const [messageType, setMessageType] = useState(""); // Estado para el tipo de mensaje (éxito/error)
  const [categories, setCategories] = useState([]); // Estado para las categorías

  // Obtener las categorías desde la API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/tipoProducto/cantidadProductos/byTipoProducto");
        const data = await response.json();
        setCategories(data); // Guardar las categorías obtenidas en el estado
      } catch (error) {
        console.error("Error al obtener las categorías:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleFormSubmit = async (values, actions) => {
    try {
      const response = await fetch("http://localhost:8080/api/tipoProducto/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: values.nombre,
          estado: 1, // Valor por defecto de estado
        }),
      });

      // Verificar el estado de la respuesta para determinar si la operación fue exitosa
      if (response.ok && response.status === 201) {
        const newCategory = await response.json();
        setMessage("Categoría creada exitosamente"); // Mostrar mensaje de éxito
        setMessageType("success");
        actions.resetForm({
          values: initialValues,
        });
        // Recargar la lista de categorías
        setCategories([...categories, newCategory]);
      } else {
        setMessage("Error al crear la categoría"); // Mostrar mensaje de error si no es 201
        setMessageType("error");
      }
    } catch {
      // Manejo de error en la solicitud (problema de conexión o API)
      setMessage("Error en la conexión o solicitud"); // Mostrar mensaje de error
      setMessageType("error");
    }
  };

  return (
    <Box m="20px">
      <Header title="CREAR CATEGORIA DE PRODUCTOS" subtitle="Crear una nueva Categoría" />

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
          isValid,
          dirty, // Para verificar si el formulario fue modificado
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
                label="Nombre de la Categoría"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.nombre}
                name="nombre"
                error={touched.nombre && !!errors.nombre}
                helperText={touched.nombre && errors.nombre}
                sx={{ gridColumn: "span 1" }}
              />
            </Box>
            <Box display="flex" justifyContent="left" mt="20px">
              <Button
                type="submit"
                color="secondary"
                variant="contained"
                disabled={!isValid || !dirty} // Deshabilitar el botón si el formulario no es válido o no ha sido modificado
              >
                Crear Categoría
              </Button>
            </Box>
          </form>
        )}
      </Formik>

      {/* Mostrar tabla centrada de categorías */}
      <Box mt="30px" display="flex" flexDirection="column" alignItems="center">
        <Header subtitle="Categorias ya creadas" />
        <TableContainer component={Paper} sx={{ width: "200px" }}>
          <Table size="small" aria-label="tabla de categorías">
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell align="center">{category.nombre}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default FormProductType;