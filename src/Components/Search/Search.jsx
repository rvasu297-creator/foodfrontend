import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiArrowLeft } from "react-icons/fi";
import "./Search.css";

const cuisines = [
  { name: "Rolls", image: "/rolls.png" },
  { name: "Pizzas", image: "/Pizza.png" },
  { name: "Tea", image: "/tea.png" },
  { name: "Burgers", image: "/burger.png" },  
  { name: "Chinese", image: "/chinese.png" },
  { name: "Cakes", image: "/cake.png" },
  { name: "Dessert", image: "/Desserts.png" },
  { name: "North Indian", image: "/northindian.png" },
  { name: "South Indian", image: "/southindian.png" },
  { name: "Sandwich", image: "/sandwich.png" },
  { name: "Ice Cream", image: "/icecream.png" },
  { name: "Snacks", image: "/snacks.png" },
];

function Search() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const filteredCuisines = cuisines.filter((cuisine) =>
    cuisine.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="search-page">
      <button
        className="search-back"
        onClick={() => navigate("/")}
      >
        <FiArrowLeft />
      </button>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for restaurants and food"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <FiSearch className="search-box-icon" />
      </div>

      <h2>Popular Cuisines</h2>

      <div className="cuisine-container">
        {filteredCuisines.map((cuisine, index) => (
          <div
            className="cuisine-item"
            key={index}
            onClick={() =>
              navigate(`/menu/${cuisine.name.toLowerCase()}`)
            }
          >
            <div className="cuisine-image">
              <img src={cuisine.image} alt={cuisine.name} />
            </div>

            <p>{cuisine.name}</p>
          </div>
        ))}
      </div>

      {filteredCuisines.length === 0 && (
        <p className="search-empty">
          No cuisines found
        </p>
      )}
    </div>
  );
}

export default Search;