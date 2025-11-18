import { Box, Button, TextField, useMediaQuery, Alert, MenuItem, FormControl, InputLabel, Select } from "@mui/material";
import { Header } from "../../components";
import { Formik } from "formik";
import * as yup from "yup";
import { useState, useEffect } from "react";

// Valores iniciales para el formulario basados en el JSON proporcionado
const initialValues = {
  modelo: "",
  marca: "",
  limiteCapacidadM3: 0,
  limiteCapacidadKg: 0,
  latitud: 14.634915,  // Valor por defecto
  longitud: -90.507877,  // Valor por defecto
  costoActivacion: 0,
  rendimientoGalon: 0,
  direccion: "Zona 1, Ciudad de Guatemala",  // Valor por defecto
  idTipoVehiculo: 0,
  idEmpleado: 0,
  idTipoCombustible: 0,
};

// Esquema de validación de Formik con Yup
const checkoutSchema = yup.object().shape({
  modelo: yup.string().required("Modelo requerido"),
  marca: yup.string().required("Marca requerida"),
  limiteCapacidadM3: yup.number().required("Capacidad en m³ requerida").positive(),
  limiteCapacidadKg: yup.number().required("Capacidad en kg requerida").positive(),
  costoActivacion: yup.number().required("Costo de activación requerido").positive(),
  rendimientoGalon: yup.number().required("Rendimiento por galón requerido").positive(),
  direccion: yup.string().required("Dirección es requerida"),
  idTipoVehiculo: yup.number().required("Tipo de vehículo requerido"),
  idEmpleado: yup.number().required("Empleado requerido"),
  idTipoCombustible: yup.number().required("Tipo de combustible requerido"),
});

const FormDriver = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [message, setMessage] = useState(""); // Estado para los mensajes
  const [messageType, setMessageType] = useState(""); // Estado para el tipo de mensaje (éxito/error)

  // Estados para almacenar los datos de las APIs
  const [vehiculos, setVehiculos] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [combustibles, setCombustibles] = useState([]);

  // Obtener los tipos de vehículos, empleados y tipos de combustible desde las APIs
  useEffect(() => {
    const fetchVehiculos = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/tipoVehiculos");
        const data = await response.json();
        setVehiculos(data);
      } catch (error) {
        console.error("Error al obtener los tipos de vehículos:", error);
      }
    };

    const fetchEmpleados = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/empleados");
        const data = await response.json();

        // Filtrar empleados con idPuesto = 2
        const empleadosFiltrados = data.filter((empleado) => empleado.idPuesto === 2);
        setEmpleados(empleadosFiltrados);
      } catch (error) {
        console.error("Error al obtener los empleados:", error);
      }
    };

    const fetchCombustibles = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/tipoCombustible");
        const data = await response.json();
        setCombustibles(data);
      } catch (error) {
        console.error("Error al obtener los tipos de combustible:", error);
      }
    };

    fetchVehiculos();
    fetchEmpleados();
    fetchCombustibles();
  }, []);

  const handleFormSubmit = async (values, actions) => {
    try {
      const response = await fetch("http://localhost:8080/api/drivers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          modelo: values.modelo,
          marca: values.marca,
          limiteCapacidadM3: parseFloat(values.limiteCapacidadM3),
          limiteCapacidadKg: parseFloat(values.limiteCapacidadKg),
          latitud: parseFloat(values.latitud),
          longitud: parseFloat(values.longitud),
          costoActivacion: parseFloat(values.costoActivacion),
          rendimientoGalon: parseFloat(values.rendimientoGalon),
          direccion: values.direccion,
          idTipoVehiculo: parseInt(values.idTipoVehiculo),
          idEmpleado: parseInt(values.idEmpleado),
          idTipoCombustible: parseInt(values.idTipoCombustible),
        }),
      });

      if (response.ok) {
        setMessage("Driver creado exitosamente"); // Mostrar mensaje de éxito
        setMessageType("success");
        actions.resetForm({
          values: initialValues,
        });
      } else {
        setMessage("Error al crear driver"); // Mostrar mensaje de error
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Error en la conexión o solicitud"); // Mostrar mensaje de error
      setMessageType("error");
    }
  };

  return (
    <Box m="20px">
      <Header title="CREAR DRIVER" subtitle="Crear un nuevo driver" />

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
              gridTemplateColumns="repeat(5, minmax(0, 1fr))"
              sx={{
                "& > div": {
                  gridColumn: isNonMobile ? undefined : "span 4",
                },
              }}
            >
              {/* Campos según el JSON */}
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Marca"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.marca}
                name="marca"
                error={touched.marca && !!errors.marca}
                helperText={touched.marca && errors.marca}
                sx={{ gridColumn: "span 1" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Modelo"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.modelo}
                name="modelo"
                error={touched.modelo && !!errors.modelo}
                helperText={touched.modelo && errors.modelo}
                sx={{ gridColumn: "span 1" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Límite de Capacidad (m³)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.limiteCapacidadM3}
                name="limiteCapacidadM3"
                error={touched.limiteCapacidadM3 && !!errors.limiteCapacidadM3}
                helperText={touched.limiteCapacidadM3 && errors.limiteCapacidadM3}
                sx={{ gridColumn: "span 1" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Límite de Capacidad (kg)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.limiteCapacidadKg}
                name="limiteCapacidadKg"
                error={touched.limiteCapacidadKg && !!errors.limiteCapacidadKg}
                helperText={touched.limiteCapacidadKg && errors.limiteCapacidadKg}
                sx={{ gridColumn: "span 1" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Costo de Activación (Q)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.costoActivacion}
                name="costoActivacion"
                error={touched.costoActivacion && !!errors.costoActivacion}
                helperText={touched.costoActivacion && errors.costoActivacion}
                sx={{ gridColumn: "span 1" }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="number"
                label="Rendimiento por Galón (km)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.rendimientoGalon}
                name="rendimientoGalon"
                error={touched.rendimientoGalon && !!errors.rendimientoGalon}
                helperText={touched.rendimientoGalon && errors.rendimientoGalon}
                sx={{ gridColumn: "span 1" }}
              />

              {/* Select para Tipo de Vehículo */}
              <FormControl fullWidth variant="filled" sx={{ gridColumn: "span 1" }}>
                <InputLabel id="idTipoVehiculo-label">Tipo de Vehículo</InputLabel>
                <Select
                  labelId="idTipoVehiculo-label"
                  id="idTipoVehiculo"
                  value={values.idTipoVehiculo}
                  onChange={handleChange}
                  name="idTipoVehiculo"
                  error={touched.idTipoVehiculo && !!errors.idTipoVehiculo}
                >
                  {vehiculos.map((vehiculo) => (
                    <MenuItem key={vehiculo.id} value={vehiculo.id}>
                      {vehiculo.nombre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Select para Tipo de Combustible */}
              <FormControl fullWidth variant="filled" sx={{ gridColumn: "span 1" }}>
                <InputLabel id="idTipoCombustible-label">Tipo de Combustible</InputLabel>
                <Select
                  labelId="idTipoCombustible-label"
                  id="idTipoCombustible"
                  value={values.idTipoCombustible}
                  onChange={handleChange}
                  name="idTipoCombustible"
                  error={touched.idTipoCombustible && !!errors.idTipoCombustible}
                >
                  {combustibles.map((combustible) => (
                    <MenuItem key={combustible.id} value={combustible.id}>
                      {combustible.nombre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Campos predefinidos y de solo lectura */}
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Latitud"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.latitud}
                name="latitud"
                error={touched.latitud && !!errors.latitud}
                helperText={touched.latitud && errors.latitud}
                sx={{ gridColumn: "span 1" }}
                InputProps={{
                  readOnly: true, // Hacer de solo lectura
                }}
              />

              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Longitud"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.longitud}
                name="longitud"
                error={touched.longitud && !!errors.longitud}
                helperText={touched.longitud && errors.longitud}
                sx={{ gridColumn: "span 1" }}
                InputProps={{
                  readOnly: true, // Hacer de solo lectura
                }}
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
                InputProps={{
                  readOnly: true, // Hacer de solo lectura
                }}
              />

              {/* Select para Empleado (mostrando solo empleados con idPuesto = 2) */}
              <FormControl fullWidth variant="filled" sx={{ gridColumn: "span 1" }}>
                <InputLabel id="idEmpleado-label">Empleado</InputLabel>
                <Select
                  labelId="idEmpleado-label"
                  id="idEmpleado"
                  value={values.idEmpleado}
                  onChange={handleChange}
                  name="idEmpleado"
                  error={touched.idEmpleado && !!errors.idEmpleado}
                >
                  {empleados.map((empleado) => (
                    <MenuItem key={empleado.id} value={empleado.id}>
                      {`${empleado.firstName} ${empleado.lastName}`}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box display="flex" justifyContent="center" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Crear Driver
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default FormDriver;