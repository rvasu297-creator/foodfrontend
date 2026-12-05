
import "./Category.css";

const categories = [
  { name: "Biriyani", image: "/Biriyani.png" },
  { name: "Pizza", image: "/Pizza.png" },
  { name: "Burger", image: "/burger.png" },
  { name: "Starters", image: "/Starters.png" },
  { name: "Desserts", image: "/Desserts.png" },
  { name: "Drinks", image: "/Drinks.png" },
];

function Category({ onShopNow }) {
  return (
    <section className="category-section" id="categories">
      <div className="category-heading">
        <span>EXPLORE OUR MENU</span>
        <h2>Our Menu Categories</h2>
        <p>Discover delicious choices for every craving</p>
      </div>

      <div className="category-container">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>

            <h3>{category.name}</h3>

            <button
              className="category-shop"
              onClick={() => onShopNow(category.name)}
            >
              Shop Now <span>→</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Category;
