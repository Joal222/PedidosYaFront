import { Routes, Route } from "react-router-dom"; // Elimina HashRouter
import Home from "../pages/common/Home";
import QuinenesSomos from "../pages/Information/QuinenesSomos";
import ProtectedRoute from "./ProtectedRoute";
import NotAuthorized from "../pages/common/NotAuthorized";
import Productos from "../pages/principal/Productos";
import Pedido from "../pages/principal/Pedido";
import PerfilCliente from "../pages/principal/PerfilCliente";
import Proveedor from "../pages/principal/Proveedor";
import ConsultaPedido from "../pages/principal/ConsultaPedido";
import { Layout } from "../../containers/Layout";
import { useUser } from "../../hooks/useUser";
import AdminLayout from "../../containers/AdminLayout";
import { 
  Dashboard, 
  Team,
  Employees,
  Customers, 
  Invoices,
  Orders,
  Fuels,
  Drivers,
  Solver,
  Suppliers, 
  Contacts,
  RouteMap, 
  Form,
  FormEmploye,
  FormSupplier,
  FormProduct,
  FormProductType,
  FormFuels,
  FormDriver,
  Products,
  ProductCategories,
  Bar,
  Line,
  Pie,
  FAQ,
  Geography,
  Calendar,
  Stream
} from "../../scenes";

const AppRoutes = () => {
  const {email, id, role} = useUser();
  //console.log(email,id, role);


  const Wrapper = role !== "ADMIN" ? Layout : AdminLayout;


  return (
    <Routes>
      <Route path="/" element={<Wrapper />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/team" element={<Team />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/fuels" element={<Fuels />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/solver" element={<Solver />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/route-map" element={<RouteMap />} /> 
        <Route path="/form" element={<Form />} />
        <Route path="/form-employe" element={<FormEmploye />} />
        <Route path="/form-supplier" element={<FormSupplier />} />
        <Route path="/form-product" element={<FormProduct />} />
        <Route path="/form-product-type" element={<FormProductType />} />
        <Route path="/form-fuels" element={<FormFuels />} />
        <Route path="/form-driver" element={<FormDriver />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/bar" element={<Bar />} />
        <Route path="/line" element={<Line />} />
        <Route path="/pie" element={<Pie />} />
        <Route path="/stream" element={<Stream />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/geography" element={<Geography />} />
        <Route path="/quienes-somos" element={<QuinenesSomos />} />
        <Route path="/not-authorized" element={<NotAuthorized />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product-categories" element={<ProductCategories />} />
        <Route path="/productos/pedido" element={<Pedido />} />
        <Route path="/perfil-cliente" element={<PerfilCliente />} />
        <Route path="/proveedor" element={<Proveedor />} />
        <Route path="/consulta-pedido" element={<ConsultaPedido />} />
        <Route path="*" element={<div>404 Pagina No Encontrada</div>} />

        {/* Rutas protegidas */}
        <Route element={<ProtectedRoute role="ADMIN" />}></Route>
        {/* Puedes agregar más rutas protegidas según sea necesario */}
      </Route>
    </Routes>
  );
};

export default AppRoutes;
