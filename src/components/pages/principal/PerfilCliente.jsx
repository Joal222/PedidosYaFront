import { useEffect, useState, useContext } from "react";
import { Grid, Typography, TextField, Button, Avatar, Paper, Box, Alert } from "@mui/material";
import { AuthContext } from "../../../context/authContext";
import axios from "axios";

export default function PerfilCliente() {
  const { user } = useContext(AuthContext);
  const [cliente, setCliente] = useState({
    firstName: "",
    lastName: "",
    telefono: "",
    telefonoEmergencia: ""
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchCliente = async () => {
      if (user) {
        try {
          const response = await axios.get(`http://localhost:8080/api/clientes/cliente/${user.id}`);
          setCliente(response.data);
        } catch (error) {
          console.error("Error fetching client data:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCliente();
  }, [user]);

  // Limpiar el mensaje después de 5 segundos
  useEffect(() => {
    if (message || errorMessage) {
      const timer = setTimeout(() => {
        setMessage("");
        setErrorMessage("");
      }, 5000);
      return () => clearTimeout(timer); // Limpiar el temporizador si el componente se desmonta
    }
  }, [message, errorMessage]);

  // Manejo del cambio en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCliente((prevCliente) => ({
      ...prevCliente,
      [name]: value,
    }));
  };

  // Enviar los datos actualizados al API
  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:8080/api/clientes/${user.id}`, {
        firstName: cliente.firstName,
        lastName: cliente.lastName,
        telefono: cliente.telefono,
        telefonoEmergencia: cliente.telefonoEmergencia
      });
      setMessage("Perfil actualizado exitosamente.");
      setErrorMessage("");
    } catch (error) {
      setMessage("");
      setErrorMessage("Error al actualizar el perfil.");
    }
  };

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '72vh', backgroundColor: "#f4f5f7" }}>
      <Paper elevation={3} sx={{ padding: 3, width: "80%", maxWidth: 900 }}>
        <Grid container spacing={3}>
          {/* Avatar y Nombre */}
          <Grid item xs={12} sm={4} display="flex" flexDirection="column" alignItems="center">
            <Avatar
              alt={`${cliente.firstName} ${cliente.lastName}`}
              src="https://avatar.iran.liara.run/public/49"
              sx={{ width: 100, height: 100, mb: 2 }}
            />
            <Typography variant="h5">{`${cliente.firstName} ${cliente.lastName}`}</Typography>
          </Grid>

          {/* Información del cliente */}
          <Grid item xs={12} sm={8}>
            <Typography variant="h6" gutterBottom>Información Personal</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre"
                  name="firstName"
                  value={cliente.firstName}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Apellido"
                  name="lastName"
                  value={cliente.lastName}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  name="telefono"
                  value={cliente.telefono}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Teléfono de Emergencia"
                  name="telefonoEmergencia"
                  value={cliente.telefonoEmergencia}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>

            {/* Mostrar mensajes de éxito o error */}
            {message && <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert>}
            {errorMessage && <Alert severity="error" sx={{ mt: 2 }}>{errorMessage}</Alert>}

            {/* Botón para modificar */}
            <Box mt={3} display="flex" justifyContent="flex-end">
              <Button variant="contained" color="primary" onClick={handleUpdate}>Actualizar Perfil</Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}