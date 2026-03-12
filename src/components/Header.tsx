/**
 * COMPONENTE: Header
 *
 * Muestra el título y descripción de la aplicación.
 * Adaptado al dominio: Tienda de Celulares
 */

const Header: React.FC = () => {
  return (
    <header className="header">
     <h1>Sistema de Gestión de Tienda de Celulares</h1>

      <p>
        Administra el inventario de celulares, accesorios, garantías,
        reparaciones y ventas utilizando React + TypeScript.
      </p>
    </header>
  );
};

export default Header;
