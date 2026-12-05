
import "./FoodCard.css";
import { FiPlus, FiHeart } from "react-icons/fi";

function FoodCard({
  food,
  onAddToCart,
  onToggleFavourite,
  isFavourite = false,
}) {
  const handleFavourite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (onToggleFavourite) {
      onToggleFavourite(food);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (onAddToCart) {
      onAddToCart(food);
    }
  };

  return (
    <div className="food-card">

      <div className="food-card-image">

        <img
          src={food.image}
          alt={food.name}
        />

        <button
          type="button"
          className={`food-favourite-btn ${
            isFavourite ? "active" : ""
          }`}
          onClick={handleFavourite}
          aria-label={
            isFavourite
              ? "Remove from favourites"
              : "Add to favourites"
          }
        >
          <FiHeart />
        </button>

      </div>

      <div className="food-card-content">

        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <div className="food-card-bottom">

          <span className="food-price">
            ₹{food.price}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
          >
            <FiPlus />
            Add
          </button>

        </div>

      </div>

    </div>
  );
}

export default FoodCard;
