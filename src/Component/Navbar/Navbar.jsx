
import styles from "../Navbar/Navbar.module.css";
import Text from "../../assets/Text.png";
import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { CartContext } from "../../Context/CartContext";
import { Heart , ShoppingCart } from "lucide-react";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);

  return (
    <nav className={styles.nav}>
      <h1 className={styles.logo}>Zesty</h1>

      <a href="/">Home</a>
      <Link to="/categories">Categories</Link>

      <Link to="/cart" style={{ position: "relative" }}>
  <ShoppingCart size={28} color="black" strokeWidth={2} />

  {cartCount > 0 && (
    <span className={styles.cartCount}>
      {cartCount}
    </span>
  )}
</Link>

      <Link to="/wishlist" className={styles.wishlist}>
        <Heart size={28} color="red"  fill="red" strokeWidth={2} />
      </Link>

      {user ? (
        <>
          <span>Welcome, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <Link to="/login" className={styles["login-btn"]}>
  Login
</Link>
      )}
    </nav>
  );
}

export default Navbar;
