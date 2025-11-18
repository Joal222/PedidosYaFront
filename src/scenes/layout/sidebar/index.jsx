/* eslint-disable react/prop-types */
import { Avatar, Box, IconButton, Typography, useTheme } from "@mui/material";
import { useContext, useState } from "react";
import { Menu, MenuItem, Sidebar } from "react-pro-sidebar";
import {

  CategoryOutlined,
  DashboardOutlined,
  MenuOutlined,
  PeopleAltOutlined,
  PeopleAltTwoTone,
  PersonOutlined,
  LocalGasStationOutlined,
  RouteOutlined,
  Calculate,
  LocalShipping,
} from "@mui/icons-material";
import avatar from "../../../assets/images/avatar.png";
import logo from "../../../assets/images/logo.png";
import Item from "./Item";
import { tokens } from "../../../hooks/theme";
import { ToggledContext } from "../../../containers/AdminLayout";
import { OrderedListOutlined, ProductOutlined } from "@ant-design/icons";

const SideBar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { toggled, setToggled } = useContext(ToggledContext);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Sidebar
      backgroundColor={colors.primary[400]}
      rootStyles={{
        border: 0,
        height: "100%",
      }}
      collapsed={collapsed}
      onBackdropClick={() => setToggled(false)}
      toggled={toggled}
      breakPoint="md"
    >
      <Menu
        menuItemStyles={{
          button: { ":hover": { background: "transparent" } },
        }}
      >
        <MenuItem
          rootStyles={{
            margin: "10px 0 20px 0",
            color: colors.gray[100],
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {!collapsed && (
              <Box
                display="flex"
                alignItems="center"
                gap="12px"
                sx={{ transition: ".3s ease" }}
              >
                <img
                  style={{ width: "30px", height: "30px", borderRadius: "8px" }}
                  src={logo}
                  alt="Argon"
                />
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  textTransform="capitalize"
                  color={colors.greenAccent[500]}
                >
                  Delivery YA
                </Typography>
              </Box>
            )}
            <IconButton onClick={() => setCollapsed(!collapsed)}>
              <MenuOutlined />
            </IconButton>
          </Box>
        </MenuItem>
      </Menu>
      {!collapsed && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            mb: "25px",
          }}
        >
          <Avatar
            alt="avatar"
            src={"https://static.vecteezy.com/system/resources/previews/020/008/751/non_2x/administrator-icon-design-free-vector.jpg"}
            sx={{ width: "100px", height: "100px" , border: "2px solid green" }}
          />
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h3" fontWeight="bold" color={colors.gray[100]}>
              Root
            </Typography>
            <Typography
              variant="h6"
              fontWeight="500"
              color={colors.greenAccent[500]}
            >
              Administrador
            </Typography>
          </Box>
        </Box>
      )}

      <Box mb={5} pl={collapsed ? undefined : "5%"}>
        <Menu
          menuItemStyles={{
            button: {
              ":hover": {
                color: "#868dfb",
                background: "transparent",
                transition: ".4s ease",
              },
            },
          }}
        >
          <Item
            title="Dashboard"
            path="/dashboard"
            colors={colors}
            icon={<DashboardOutlined />}
          />
        </Menu>
        <Typography
          variant="h6"
          color={colors.gray[300]}
          sx={{ m: "15px 0 5px 20px" }}
        >
          {!collapsed ? "Datos" : " "}
        </Typography>{" "}
        <Menu
          menuItemStyles={{
            button: {
              ":hover": {
                color: "#868dfb",
                background: "transparent",
                transition: ".4s ease",
              },
            },
          }}
        >
          <Item
            title="Clientes"
            path="/customers"
            colors={colors}
            icon={<PeopleAltOutlined />}
          />
          <Item
            title="Empleados"
            path="/employees"
            colors={colors}
            icon={<PeopleAltOutlined />}
          />
          <Item
            title="Proveedores"
            path="/suppliers"
            colors={colors}
            icon={<PeopleAltTwoTone />}
          />
          <Item
            title="Pedidos"
            path="/orders"
            colors={colors}
            icon={<OrderedListOutlined />}
          />
          <Item
            title="Productos"
            path="/products"
            colors={colors}
            icon={<ProductOutlined />}
          />
          <Item
            title="Catergorias"
            path="/product-categories"
            colors={colors}
            icon={<CategoryOutlined />}
          />
          <Item
            title="Combustibles"
            path="/fuels"
            colors={colors}
            icon={<LocalGasStationOutlined />}
          />
          <Item
            title="Drivers"
            path="/drivers"
            colors={colors}
            icon={<LocalShipping />}
          />
          <Item
            title="Solver"
            path="/solver"
            colors={colors}
            icon={<Calculate />}
          />
          <Item
            title="Calculo de Rutas"
            path="/route-map"
            colors={colors}
            icon={<RouteOutlined />}
          />
        </Menu>
        <Typography
          variant="h6"
          color={colors.gray[300]}
          sx={{ m: "15px 0 5px 20px" }}
        >
          {!collapsed ? "Formularios" : " "}
        </Typography>
        <Menu
          menuItemStyles={{
            button: {
              ":hover": {
                color: "#868dfb",
                background: "transparent",
                transition: ".4s ease",
              },
            },
          }}
        >
          <Item
            title="Formulario Empleado"
            path="/form-employe"
            colors={colors}
            icon={<PersonOutlined />}
          />
          <Item
            title="Formulario Proveedor"
            path="/form-supplier"
            colors={colors}
            icon={<PersonOutlined />}
          />
          <Item
            title="Formulario Producto"
            path="/form-product"
            colors={colors}
            icon={<ProductOutlined />}
          />
          <Item
            title="Formulario Categoria Producto"
            path="/form-product-type"
            colors={colors}
            icon={<CategoryOutlined />}
          />
          <Item
            title="Formulario Combustible"
            path="/form-fuels"
            colors={colors}
            icon={<LocalGasStationOutlined />}
          />
          <Item
            title="Formulario Drivers"
            path="/form-driver"
            colors={colors}
            icon={<LocalShipping />}
          />
         {/*  <Item
            title="Calendar"
            path="/calendar"
            colors={colors}
            icon={<CalendarTodayOutlined />}
          />
          <Item
            title="FAQ Page"
            path="/faq"
            colors={colors}
            icon={<HelpOutlineOutlined />}
          /> */}
        </Menu>
        {/* <Typography
          variant="h6"
          color={colors.gray[300]}
          sx={{ m: "15px 0 5px 20px" }}
        >
          {!collapsed ? "Charts" : " "}
        </Typography> */}
        <Menu
          menuItemStyles={{
            button: {
              ":hover": {
                color: "#868dfb",
                background: "transparent",
                transition: ".4s ease",
              },
            },
          }}
        >
          {/* <Item
            title="Bar Chart"
            path="/bar"
            colors={colors}
            icon={<BarChartOutlined />}
          />
          <Item
            title="Pie Chart"
            path="/pie"
            colors={colors}
            icon={<DonutLargeOutlined />}
          />
          <Item
            title="Line Chart"
            path="/line"
            colors={colors}
            icon={<TimelineOutlined />}
          />
          <Item
            title="Geography Chart"
            path="/geography"
            colors={colors}
            icon={<MapOutlined />}
          />
          <Item
            title="Stream Chart"
            path="/stream"
            colors={colors}
            icon={<WavesOutlined />}
          /> */}
        </Menu>
      </Box>
    </Sidebar>
  );
};

export default SideBar;
