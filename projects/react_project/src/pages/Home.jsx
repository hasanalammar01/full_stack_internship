
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">

      <div className="hero">

        <h1>Welcome to ShopReact 🛍️</h1>

        <p>
          Discover amazing products and add your
          favorites to your shopping cart.
        </p>

        <Link
          to="/products"
          className="main-button"
        >
          View Products
        </Link>

      </div>

    </main>
  );
}

export default Home;