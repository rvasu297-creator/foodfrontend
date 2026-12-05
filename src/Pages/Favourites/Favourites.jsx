
import { useEffect } from "react";
import { useCart } from "../../Context/CartContext";
import Navbar from "../../Components/Navbar/Navbar";
import FoodCard from "../../Components/FoodCard/FoodCard";
import "./Favourites.css";

function Favourites() {
  const {
    favourites,
    favouriteLoading,
    fetchFavourites,
    toggleFavourite,
    isFavourite,
    addToCart,
  } = useCart();

  useEffect(() => {
    fetchFavourites();
  }, [fetchFavourites]);

  return (
    <div className="favourites-page">
      <Navbar />

      <section className="favourites-content">
        <div className="favourites-heading">
          <span>YOUR SPECIAL COLLECTION</span>
          <h1>My Favourites</h1>
          <p>Your favourite foods are waiting for you!</p>
        </div>

        {favouriteLoading ? (
          <p className="favourite-message">Loading favourites...</p>
        ) : favourites.length === 0 ? (
          <div className="empty-favourites">
            <h2>No Favourites Yet!</h2>
            <p>Add your favourite foods by clicking the heart icon.</p>
          </div>
        ) : (
          <div className="favourites-food-container">
            {favourites.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onAddToCart={addToCart}
                onToggleFavourite={toggleFavourite}
                isFavourite={isFavourite(food.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Favourites;
