// import { Link } from "react-router-dom";
// import { FiShoppingCart } from "react-icons/fi";

// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
//       <div className="container">

//        <Link className="navbar-brand fw-bold fs-2" to="/">
//   <span className="text-dark">Shop</span>
//   <span className="text-primary">Ease</span>
// </Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarNav">

//           <ul className="navbar-nav mx-auto">

//             <li className="nav-item">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/shop">Shop</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/contact">Contact</Link>
//             </li>

//           </ul>

//          <button className="btn btn-primary rounded-pill px-4">
//   <FiShoppingCart className="me-2" />
//   Cart
// </button>

//         </div>

//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// import { Link } from "react-router-dom";
// import { FiShoppingBag, FiSearch, FiUser } from "react-icons/fi";

// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top py-3">
//       <div className="container">

//         <Link className="navbar-brand fw-bold fs-3" to="/">
//           <span style={{ color: "#111" }}>GLAZE</span>
//           <span style={{ color: "#C9A227" }}>WEAR</span>
//         </Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navMenu"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navMenu">

//           <ul className="navbar-nav mx-auto gap-lg-3">

//             <li className="nav-item">
//               <Link className="nav-link fw-semibold" to="/">Home</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link fw-semibold" to="/shop">Shop</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link fw-semibold" to="/new">New Arrivals</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link fw-semibold" to="/men">Men</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link fw-semibold" to="/women">Women</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link fw-semibold" to="/contact">Contact</Link>
//             </li>

//           </ul>

//           {/* <div className="d-flex align-items-center gap-3">

//             <FiSearch size={20} style={{ cursor: "pointer" }} />

//             <FiUser size={20} style={{ cursor: "pointer" }} />

//             <button className="btn btn-dark rounded-pill px-3">
//               <FiShoppingBag className="me-2" />
//               0
//             </button>

//           </div> */}
//           <div className="d-flex align-items-center gap-3">

//   <FiSearch className="nav-icon" size={21} />

//   <FiUser className="nav-icon" size={21} />

//   <button className="cart-btn">
//     <FiShoppingBag size={20} />
//     <span className="ms-2">Cart</span>

//     <span className="cart-count">
//       0
//     </span>
//   </button>

// </div>

//         </div>

//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiSearch,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="luxury-navbar">
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className=" logo img">
          <img src="/logo.png" alt="GlazeWear Logo" />
        </Link>

        {/* Desktop Menu */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/new" onClick={() => setMenuOpen(false)}>New Arrivals</Link></li>
          <li><Link to="/men" onClick={() => setMenuOpen(false)}>Men</Link></li>
          <li><Link to="/women" onClick={() => setMenuOpen(false)}>Women</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>

        {/* Right Side */}
        <div className="nav-actions">
          <FiSearch className="nav-icon" />
          <FiUser className="nav-icon" />

          <button className="luxury-cart">
            <FiShoppingBag />
            <small>0</small>
          </button>

          {/* Mobile Menu Button */}
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;