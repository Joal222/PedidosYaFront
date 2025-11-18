import { useContext, useState } from "react";
import { Dropdown, Menu } from "antd";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
} from "@nextui-org/react";
import { TfiMenu } from "react-icons/tfi";
import { AuthContext } from "../../context/authContext";
import { useAuthModal } from "../../context/AuthModalContext";
import AuthModal from "../../components/auth/Auth";
import { initialStateUser } from "../../constants/initialUser";
import { useNavigate } from "react-router-dom";

function NavBar() {
  const { openAuthModal } = useAuthModal();
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(initialStateUser);
    navigate("/");
  };

  const menu = (
    <Menu>
      <Menu.Item key="logout" onClick={handleLogout}>
        Cerrar sesión
      </Menu.Item>
      <Menu.Item
        key="profile"
        onClick={() => (window.location.href = "/#/perfil-cliente")}
      >
        Mi perfil
      </Menu.Item>
    </Menu>
  );

  return (
    <>
      <Navbar className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white shadow-lg py-4">
        <NavbarBrand>
          <Link href="/#" className="text-white">
            <p className="font-bold text-xl">Delivery YA</p>
          </Link>
        </NavbarBrand>

        {/* Menú hamburguesa para pantallas pequeñas */}
        <Button
          auto
          light
          aria-label="menu"
          className="lg:hidden ml-auto text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <TfiMenu size={24} />
        </Button>

        <NavbarContent
          className={`lg:flex gap-8 ${isMenuOpen ? "block" : "hidden"}`}
          justify="center"
        >
          <NavbarItem>
            <Link
              className="text-white hover:text-orange-200"
              href="/#/quienes-somos"
            >
              Quienes Somos
            </Link>
          </NavbarItem>
          <NavbarItem isActive>
            <Link
              className="text-white hover:text-orange-200"
              href="/#/productos"
              aria-current="page"
            >
              Productos
            </Link>
          </NavbarItem>
          
          {/* Mostrar "Consultar Pedido" solo si el usuario ha iniciado sesión */}
          {user.email && (
            <NavbarItem>
              <Link
                className="text-white hover:text-orange-200"
                href="/#/consulta-pedido"
              >
                Consultar Pedido
              </Link>
            </NavbarItem>
          )}

          {user.email && (
            <NavbarItem className="lg:hidden">
              <Dropdown overlay={menu} placement="bottomRight" arrow>
                <Button className="ml-4 bg-white text-orange-600">
                  <TfiMenu size={24} />
                </Button>
              </Dropdown>
            </NavbarItem>
          )}
        </NavbarContent>

        {/* Botón "Iniciar Sesión" visible en todas las pantallas */}
        <NavbarContent justify="end">
          <NavbarItem className="flex items-center">
            {user.email ? (
              <span className="text-white font-semibold">{user.email}</span>
            ) : (
              <a
                href="#"
                className="btn bg-white text-orange-600 font-bold hover:bg-orange-100 px-4 py-2 rounded-lg"
                onClick={(e) => {
                  e.preventDefault();
                  openAuthModal();
                }}
              >
                Iniciar Sesión
              </a>
            )}
          </NavbarItem>

          {/* Botón desplegable solo para usuarios logueados */}
          {user.email && (
            <NavbarItem className="hidden lg:flex items-center">
              <Dropdown overlay={menu} placement="bottomRight" arrow>
                <Button className="ml-4 bg-white text-orange-600">
                  <TfiMenu size={24} />
                </Button>
              </Dropdown>
            </NavbarItem>
          )}
        </NavbarContent>
      </Navbar>
      <AuthModal />
    </>
  );
}

export default NavBar;