import { NavLink } from 'react-router'
import './NavBar.css'

// Add, rename or reorder pages here
const links = [
  { label: 'Home', path: '/' },
  { label: 'Collaboration', path: '/collaboration' },
]

function NavBar() {
  return (
    <nav className="navbar">
      {links.map((link) => (
        <NavLink key={link.path} to={link.path} className="nav-link">
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default NavBar