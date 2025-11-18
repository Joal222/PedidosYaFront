import { Outlet } from "react-router-dom"


export const NoAuth = () => {
  return (
    <div>
        <h1>No Auth</h1>
        <p>Esta página no requiere autenticación</p>
        <Outlet />
    </div>
  )
}
