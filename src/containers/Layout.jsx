import Footer from "../components/footer/Footer";import NavBar from "../components/navbar/NavBar"
import { Outlet } from "react-router-dom"


export const Layout = () => {
  return (
    <div>
        <NavBar />
        <main>
            <Outlet />
        </main>
        <Footer />
    </div>
  )
}
