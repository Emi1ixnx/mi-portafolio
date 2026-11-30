function Navbar() {
  return (
    <nav className="navbar bg-body-tertiary">
      <div className="container">
        <a className="navbar-brand" href="#inicio">Emiliano Aguilar</a>
        <div className="navbar-nav flex-row gap-3">
          <a className="nav-link" href="#proyectos">Proyectos</a>
          <a className="nav-link" href="#sobre-mi">Sobre mí</a>
          <a className="nav-link" href="#contacto">Contacto</a>
          <a className="nav-link" href="#habilidades">Habilidades</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar