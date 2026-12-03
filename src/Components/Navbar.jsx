function Navbar() {
  return (
    <nav aria-label="Main navigation">
      <div className="mycontainer">
        <a className="logo" href="#home" aria-label="KeyNest home">
          <span>&lt;</span> KEY<span>Nest/&gt;</span>
        </a>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#vault">My vault</a></li>
          <li><a href="#footer">About</a></li>
        </ul>
        <a href="https://github.com" aria-label="Visit GitHub">
          <img className="w-5 h-5 invert" src="/icons/github.svg" alt="" />
        </a>
      </div>
    </nav>
  )
}

export default Navbar
