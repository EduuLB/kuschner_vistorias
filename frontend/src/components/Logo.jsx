function Logo({ href = '#topo' }) {
  return (
    <a className="logo" href={href} aria-label="Kurschner Vistorias Cautelares, início">
      <span className="logo-nome">KURSCHNER</span>
      <span className="logo-sub">VISTORIAS CAUTELARES</span>
    </a>
  )
}

export default Logo
