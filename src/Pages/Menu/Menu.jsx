
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import Navbar from "../../Components/Navbar/Navbar";
import FoodCard from "../../Components/FoodCard/FoodCard";
import "./Menu.css";

function Menu() {
  const { category } = useParams();

  const {
    addToCart,
    toggleFavourite,
    isFavourite,
  } = useCart();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
         `https://foodbackend-893i.onrender.com/api/foods/?category=${encodeURIComponent(category)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch foods");
        }

        const data = await response.json();
        setFoods(data);
      } catch (err) {
        setError("Unable to load foods. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, [category]);

  return (
    <div className="menu-page">
      <Navbar />

      <section className="menu-content">
        <div className="menu-heading">
          <span>EXPLORE OUR FOOD</span>
          <h1>{category} Menu</h1>
          <p>Choose your favourite food and enjoy!</p>
        </div>

        {loading ? (
          <p className="menu-message">Loading foods...</p>
        ) : error ? (
          <p className="menu-message">{error}</p>
        ) : foods.length === 0 ? (
          <p className="menu-message">
            No foods available in this category.
          </p>
        ) : (
          <div className="menu-food-container">
            {foods.map((food) => (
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

export default Menu;