import { Box, Button, TextField, useMediaQuery, Alert, MenuItem, Select, InputLabel, FormControl, Typography, IconButton } from "@mui/material";
import { Header } from "../../components";
import { Formik, FieldArray } from "formik";
import * as yup from "yup";
import { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

// Valores iniciales para el formulario
const initialValues = {
  descripcion: "",
  nombreProducto: "",
  dimensionM3: "",
  pesoKg: "",
  precio: "",
  url: "",
  idTipoProducto: "",
  proveedores: [{ idProveedor: "", disponibilidad: "" }],  // Múltiples proveedores
};

// Esquema de validación de Formik con Yup
const checkoutSchema = yup.object().shape({
  descripcion: yup.string().required("required"),
  nombreProducto: yup.string().required("required"),
  dimensionM3: yup.number().required("required").positive(),
  pesoKg: yup.number().required("required").positive(),
  precio: yup.number().required("required").positive(),
  url: yup.string().url("URL inválida").required("required"),
  idTipoProducto: yup.string().required("required"),  // Validación para el tipo de producto
  proveedores: yup.array().of(
    yup.object().shape({
      idProveedor: yup.string().required("required"),  // Validación para el proveedor
      disponibilidad: yup.number().required("required").positive(),  // Validación para la disponibilidad
    })
  ),
});

const FormProduct = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [message, setMessage] = useState(""); // Estado para los mensajes
  const [messageType, setMessageType] = useState(""); // Estado para el tipo de mensaje (éxito/error)
  const [tipoProductos, setTipoProductos] = useState([]);  // Estado para los tipos de productos
  const [proveedores, setProveedores] = useState([]);  // Estado para los proveedores

  // Obtener los tipos de productos desde el API
  useEffect(() => {
    const fetchTipoProductos = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/tipoProducto/cantidadProductos/byTipoProducto");
        const data = await response.json();
        setTipoProductos(data);  // Guardar los tipos de productos en el estado
      } catch (error) {
        console.error("Error al obtener los tipos de productos:", error);
      }
    };
    fetchTipoProductos();
  }, []);

  // Obtener los proveedores desde el API
  useEffect(() => {
    const fetchProveedores = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/proveedor/get/supplierAll");
        const data = await response.json();
        setProveedores(data);  // Guardar los proveedores en el estado
      } catch (error) {
        console.error("Error al obtener los proveedores:", error);
      }
    };
    fetchProveedores();
  }, []);

  const handleFormSubmit = async (values, actions) => {
    try {
      const response = await fetch("http://localhost:8080/api/productos/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          descripcion: values.descripcion,
          nombreProducto: values.nombreProducto,
          dimensionM3: parseFloat(values.dimensionM3),
          pesoKg: parseFloat(values.pesoKg),
          precio: parseFloat(values.precio),
          url: values.url,
          idTipoProducto: parseInt(values.idTipoProducto, 10),  // Enviar el idTipoProducto como número
          proveedores: values.proveedores.map(proveedor => ({
            idProveedor: parseInt(proveedor.idProveedor, 10),
            disponibilidad: parseFloat(proveedor.disponibilidad),
          })),
        }),
      });

      if (response.ok) {
        setMessage("Producto creado exitosamente");  // Mostrar mensaje de éxito
        setMessageType("success");
        actions.resetForm({
          values: initialValues,
        });
      } else {
        setMessage("Error al crear producto");  // Mostrar mensaje de error
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Error en la conexión o solicitud");  // Mostrar mensaje de error
      setMessageType("error");
    }
  };

  return (
    <Box m="20px">
      <Header title="CREAR PRODUCTO" subtitle="Crear un nuevo producto" />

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
              gap="10px"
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
                label="Nombre del Producto"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.nombreProducto}
                name="nombreProducto"
                error={touched.nombreProducto && !!errors.nombreProducto}
                helperText={touched.nombreProducto && errors.nombreProducto}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Descripción"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.descripcion}
                name="descripcion"
                error={touched.descripcion && !!errors.descripcion}
                helperText={touched.descripcion && errors.descripcion}
                sx={{ gridColumn: "span 2" }}
              />
              
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Dimensión (m3)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.dimensionM3}
                name="dimensionM3"
                error={touched.dimensionM3 && !!errors.dimensionM3}
                helperText={touched.dimensionM3 && errors.dimensionM3}
                sx={{ gridColumn: "span 1" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Peso (kg)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.pesoKg}
                name="pesoKg"
                error={touched.pesoKg && !!errors.pesoKg}
                helperText={touched.pesoKg && errors.pesoKg}
                sx={{ gridColumn: "span 1" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Precio (Q)"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.precio}
                name="precio"
                error={touched.precio && !!errors.precio}
                helperText={touched.precio && errors.precio}
                sx={{ gridColumn: "span 1" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="URL de Imagen"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.url}
                name="url"
                error={touched.url && !!errors.url}
                helperText={touched.url && errors.url}
                sx={{ gridColumn: "span 2" }}
              />

              {/* Select para elegir el tipo de producto */}
              <FormControl fullWidth variant="filled" sx={{ gridColumn: "span 1" }}>
                <InputLabel id="tipoProducto-label">Tipo de Producto</InputLabel>
                <Select
                  labelId="tipoProducto-label"
                  id="idTipoProducto"
                  value={values.idTipoProducto}
                  onChange={handleChange}
                  name="idTipoProducto"
                  error={touched.idTipoProducto && !!errors.idTipoProducto}
                >
                  {tipoProductos.map((tipoProducto) => (
                    <MenuItem key={tipoProducto.id} value={tipoProducto.id}>
                      {tipoProducto.nombre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Proveedores en una lista hacia abajo */}
              <FieldArray name="proveedores">
                {({ push, remove }) => (
                  <>
                    {values.proveedores.map((proveedor, index) => (
                      <Box key={index} display="flex" flexDirection="column" mb={2} sx={{ gridColumn: "span 4" }}>
                        <Typography variant="h6">Proveedor {index + 1}</Typography>
                        <FormControl fullWidth variant="filled" sx={{ mb: 1 }}>
                          <InputLabel id={`proveedor-label-${index}`}>Proveedor</InputLabel>
                          <Select
                            labelId={`proveedor-label-${index}`}
                            id={`idProveedor-${index}`}
                            value={proveedor.idProveedor}
                            onChange={handleChange}
                            name={`proveedores.${index}.idProveedor`}
                            error={touched.proveedores?.[index]?.idProveedor && !!errors.proveedores?.[index]?.idProveedor}
                          >
                            {proveedores.map((prov) => (
                              <MenuItem key={prov.id} value={prov.id}>
                                {prov.nombreComercial}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        <TextField
                          fullWidth
                          variant="filled"
                          type="text"
                          label="Cantidad"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          value={proveedor.disponibilidad}
                          name={`proveedores.${index}.disponibilidad`}
                          error={touched.proveedores?.[index]?.disponibilidad && !!errors.proveedores?.[index]?.disponibilidad}
                          helperText={touched.proveedores?.[index]?.disponibilidad && errors.proveedores?.[index]?.disponibilidad}
                        />

                        <IconButton onClick={() => remove(index)} color="secondary" sx={{ alignSelf: "flex-end", mt: 1 }}>
                          <RemoveIcon />
                        </IconButton>
                      </Box>
                    ))}
                    <Button
                      type="button"
                      onClick={() => push({ idProveedor: "", disponibilidad: "" })}
                      color="secondary"
                      startIcon={<AddIcon />}
                      sx={{ gridColumn: "span 4", mt: -2 }}
                    >
                      Agregar Proveedor
                    </Button>
                  </>
                )}
              </FieldArray>
            </Box>
            <Box display="flex" justifyContent="center" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Crear Producto
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default FormProduct;