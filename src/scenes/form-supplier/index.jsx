import { Box, Button, TextField, useMediaQuery, Alert } from "@mui/material";
import { Header } from "../../components";
import { Formik } from "formik";
import * as yup from "yup";
import { useState, useRef } from "react";
import {
  GoogleMap,
  Marker,
  useLoadScript,
  StandaloneSearchBox,
} from "@react-google-maps/api";

// Valores iniciales para el formulario
const initialValues = {
  nombreComercial: "",
  latitud: 14.703523868582117, // Latitud inicial
  longitud: -90.58251820061204, // Longitud inicial
  direccion: "",
  horarioAtencion: "",
  pbx: "",
};

// Esquema de validación de Formik con Yup
const checkoutSchema = yup.object().shape({
  nombreComercial: yup.string().required("required"),
  latitud: yup.number().required("required"),
  longitud: yup.number().required("required"),
  direccion: yup.string().required("required"),
  horarioAtencion: yup.string().required("required"),
  pbx: yup
    .string()
    .matches(/^[0-9]+$/, "Phone number is not valid")
    .required("required"),
});

const FormSupplier = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");
  const [message, setMessage] = useState(""); // Estado para los mensajes
  const [messageType, setMessageType] = useState(""); // Estado para el tipo de mensaje (éxito/error)

  const searchBoxRef = useRef(null);
  const mapRef = useRef(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyDovc6Tg3yNya8AFWbvOILz11d0P12o77M",
    libraries: ["places"],
  });

  const handleFormSubmit = async (values, actions) => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/proveedor/post/supplier",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombreComercial: values.nombreComercial,
            latitud: parseFloat(values.latitud),
            longitud: parseFloat(values.longitud),
            direccion: values.direccion,
            horarioAtencion: values.horarioAtencion,
            pbx: values.pbx,
          }),
        }
      );

      if (response.ok) {
        setMessage("Proveedor creado exitosamente");
        setMessageType("success");
        actions.resetForm({
          values: initialValues,
        });
      } else {
        setMessage("Error al crear proveedor");
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Error en la conexión o solicitud");
      setMessageType("error");
    }
  };

  const onPlacesChanged = (setFieldValue) => {
    const places = searchBoxRef.current.getPlaces();
    if (places && places.length > 0) {
      const place = places[0];
      if (place.geometry) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        setFieldValue("latitud", lat);
        setFieldValue("longitud", lng);
        setFieldValue("direccion", place.formatted_address); // Actualizar dirección automáticamente
      }
    }
  };

  const renderMap = (values, setFieldValue) => {
    if (!isLoaded || !values.latitud || !values.longitud)
      return <div>Cargando mapa...</div>;

    return (
      <GoogleMap
        ref={mapRef}
        mapContainerStyle={{ width: "100%", height: "400px" }}
        center={{ lat: values.latitud, lng: values.longitud }}
        zoom={15}
      >
        <Marker
          key={`${values.latitud}-${values.longitud}`}
          position={{ lat: values.latitud, lng: values.longitud }}
          draggable={true}
          onDragEnd={(e) => {
            const newLat = e.latLng.lat();
            const newLng = e.latLng.lng();
            setFieldValue("latitud", newLat);
            setFieldValue("longitud", newLng);

            // Geocoder para obtener la dirección automáticamente
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode(
              { location: { lat: newLat, lng: newLng } },
              (results, status) => {
                if (status === "OK" && results[0]) {
                  setFieldValue("direccion", results[0].formatted_address); // Actualizar dirección
                }
              }
            );
          }}
        />
        <StandaloneSearchBox
          onLoad={(ref) => (searchBoxRef.current = ref)}
          onPlacesChanged={() => onPlacesChanged(setFieldValue)}
        >
          <input
            type="text"
            placeholder="Buscar en el mapa"
            style={{
              boxSizing: "border-box",
              border: "1px solid transparent",
              width: "240px",
              height: "32px",
              marginTop: "10px",
              padding: "0 12px",
              borderRadius: "3px",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.3)",
              fontSize: "14px",
              outline: "none",
              textOverflow: "ellipsis",
              position: "absolute",
              left: "50%",
              top: "10px",
              transform: "translateX(-50%)",
              color: "gray", // Cambiar el color del texto a verde
            }}
          />
        </StandaloneSearchBox>
      </GoogleMap>
    );
  };

  return (
    <Box m="20px">
      <Header title="CREAR PROVEEDOR" subtitle="Crear un nuevo proveedor" />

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
          setFieldValue,
        }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap="20px"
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
                label="Nombre Comercial"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.nombreComercial}
                name="nombreComercial"
                error={touched.nombreComercial && !!errors.nombreComercial}
                helperText={touched.nombreComercial && errors.nombreComercial}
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
                InputProps={{
                  readOnly: true, // Bloquear el campo para que solo sea de lectura
                }}
              />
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
                sx={{ gridColumn: "span 2" }}
                InputProps={{
                  readOnly: true, // Bloquear el campo para que solo sea de lectura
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
                sx={{ gridColumn: "span 2" }}
                InputProps={{
                  readOnly: true, // Bloquear el campo para que solo sea de lectura
                }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="Horario de Atención"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.horarioAtencion}
                name="horarioAtencion"
                error={touched.horarioAtencion && !!errors.horarioAtencion}
                helperText={touched.horarioAtencion && errors.horarioAtencion}
                sx={{ gridColumn: "span 2" }}
              />
              <TextField
                fullWidth
                variant="filled"
                type="text"
                label="PBX"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.pbx}
                name="pbx"
                error={touched.pbx && !!errors.pbx}
                helperText={touched.pbx && errors.pbx}
                sx={{ gridColumn: "span 2" }}
              />
            </Box>

            <Box mt="20px">{renderMap(values, setFieldValue)}</Box>
            <Box display="flex" justifyContent="center" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Crear Proveedor
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

export default FormSupplier;
