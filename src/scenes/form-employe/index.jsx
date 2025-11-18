import { Box, Button, TextField, useMediaQuery, Alert, MenuItem, FormControl, InputLabel, Select } from "@mui/material";
import { Header } from "../../components";
import { Formik } from "formik";
import * as yup from "yup";
import { useState, useEffect } from "react";

// Valores iniciales para el formulario
const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  direccion: "",
  telefono: "",
  dpi: "",
  idPuesto: "", // Nuevo campo para el puesto
};

// Esquema de validación de Formik con Yup
const checkoutSchema = yup.object().shape({
  firstName: yup.string().required("Nombre es requerido"),
  lastName: yup.string().required("Apellido es requerido"),
  email: yup.string().email("Correo inválido").required("Correo es requerido"),
  password: yup.string().required("Contraseña es requerida"),
  direccion: yup.string().required("Dirección es requerida"),
  telefono: yup
    .string()
    .matches(/^[0-9]+$/, "Número de teléfono inválido")
    .required("Teléfono es requerido"),
  dpi: yup.string().required("DPI es requerido"),
  idPuesto: yup.string().required("Puesto es requerido"), // Validación del campo puesto
});

const FormEmploye = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [message, setMessage] = useState(""); // Estado para los mensajes
  const [messageType, setMessageType] = useState(""); // Estado para el tipo de mensaje (éxito/error)
  const [puestos, setPuestos] = useState([]); // Estado para almacenar los puestos

  // Obtener los puestos desde la API
  useEffect(() => {
    const fetchPuestos = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/puesto");
        const data = await response.json();
        setPuestos(data); // Guardar los puestos obtenidos en el estado
      } catch (error) {
        console.error("Error al obtener los puestos:", error);
      }
    };

    fetchPuestos();
  }, []);

  const handleFormSubmit = async (values, actions) => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/register/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          password: values.password,
          direccion: values.direccion,
          telefono: values.telefono,
          dpi: values.dpi,
          idPuesto: parseInt(values.idPuesto, 10), // Enviar el idPuesto seleccionado
        }),
      });

      if (response.ok) {
        setMessage("Empleado creado exitosamente"); // Mostrar mensaje de éxito
        setMessageType("success");
        actions.resetForm({
          values: initialValues,
        });
      } else {
        setMessage("Error al crear Empleado"); // Mostrar mensaje de error
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Error en la conexión o solicitud"); // Mostrar mensaje de error
      setMessageType("error");
    }
  };

  return (
    <Box m="20px">
      <Header title="CREAR EMPLEADO" subtitle="Crear un nuevo empleado" />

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
                  gridColumn: isNonMobile ? undefined : "span 4",
                },
              }}
            >
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Nombre"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.firstName}
                name="firstName"
                error={touched.firstName && !!errors.firstName}
                helperText={touched.firstName && errors.firstName}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Apellido"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.lastName}
                name="lastName"
                error={touched.lastName && !!errors.lastName}
                helperText={touched.lastName && errors.lastName}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="email"
                label="Correo Electrónico"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.email}
                name="email"
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="password"
                label="Contraseña"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.password}
                name="password"
                error={touched.password && !!errors.password}
                helperText={touched.password && errors.password}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Dirección"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.direccion}
                name="direccion"
                error={touched.direccion && !!errors.direccion}
                helperText={touched.direccion && errors.direccion}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Teléfono"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.telefono}
                name="telefono"
                error={touched.telefono && !!errors.telefono}
                helperText={touched.telefono && errors.telefono}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="DPI"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.dpi}
                name="dpi"
                error={touched.dpi && !!errors.dpi}
                helperText={touched.dpi && errors.dpi}
                sx={{ gridColumn: "span 2" }}
              />

              {/* Select para elegir el puesto */}
              <FormControl fullWidth variant="filled" sx={{ gridColumn: "span 1" }}>
                <InputLabel id="idPuesto-label">Puesto</InputLabel>
                <Select
                  labelId="idPuesto-label"
                  id="idPuesto"
                  value={values.idPuesto}
                  onChange={handleChange}
                  name="idPuesto"
                  error={touched.idPuesto && !!errors.idPuesto}
                >
                  {puestos.map((puesto) => (
                    <MenuItem key={puesto.id} value={puesto.id}>
                      {puesto.descripcion}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box display="flex" justifyContent="center" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Crear Empleado
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default FormEmploye;