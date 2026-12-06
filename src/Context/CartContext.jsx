
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const CartContext = createContext();

const API_URL = "https://foodbackend-893i.onrender.com/api";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [favourites, setFavourites] = useState([]);
  const [favouriteLoading, setFavouriteLoading] = useState(false);

  const getResponseData = async (response) => {
    const responseText = await response.text();

    if (!responseText) return {};

    try {
      return JSON.parse(responseText);
    } catch {
      return { detail: responseText };
    }
  };

  const refreshAccessToken = useCallback(async () => {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) return null;

    try {
      const response = await fetch(`${API_URL}/token/refresh/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh: refreshToken,
        }),
      });

      const data = await getResponseData(response);

      if (!response.ok || !data.access) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        return null;
      }

      localStorage.setItem("accessToken", data.access);

      return data.access;
    } catch (error) {
      console.error("Token Refresh Error:", error);
      return null;
    }
  }, []);

  const authorizedRequest = useCallback(
    async (url, options = {}) => {
      let token = localStorage.getItem("accessToken");

      if (!token) return null;

      const sendRequest = (accessToken) => {
        const headers = {
          ...options.headers,
          Authorization: `Bearer ${accessToken}`,
        };

        return fetch(url, {
          ...options,
          headers,
        });
      };

      let response = await sendRequest(token);

      if (response.status === 401) {
        token = await refreshAccessToken();

        if (!token) return response;

        response = await sendRequest(token);
      }

      return response;
    },
    [refreshAccessToken]
  );

  const addToCart = (food) => {
    setCart((prevCart) => {
      const existingFood = prevCart.find(
        (item) => item.id === food.id
      );

      if (existingFood) {
        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...food, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCartOpen(false);
  };

  const fetchFavourites = useCallback(async () => {
    setFavourites([]);

    const token = localStorage.getItem("accessToken");

    if (!token) {
      setFavouriteLoading(false);
      return;
    }

    try {
      setFavouriteLoading(true);

      const response = await authorizedRequest(
        `${API_URL}/favourites/`,
        {
          method: "GET",
        }
      );

      if (!response) {
        setFavourites([]);
        return;
      }

      const data = await getResponseData(response);

      if (!response.ok) {
        throw new Error(
          data.detail || data.message || "Unable to fetch favourites"
        );
      }

      setFavourites(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Favourite Fetch Error:", error);
      setFavourites([]);
    } finally {
      setFavouriteLoading(false);
    }
  }, [authorizedRequest]);

  useEffect(() => {
    fetchFavourites();

    const handleAuthChange = () => {
      fetchFavourites();
    };

    window.addEventListener("auth-changed", handleAuthChange);

    return () => {
      window.removeEventListener("auth-changed", handleAuthChange);
    };
  }, [fetchFavourites]);

  const toggleFavourite = async (food) => {
    if (!localStorage.getItem("accessToken")) {
      alert("Please login to add favourites");
      return;
    }

    const alreadyFavourite = favourites.some(
      (item) => item.id === food.id
    );

    try {
      const response = await authorizedRequest(
        `${API_URL}/favourites/`,
        {
          method: alreadyFavourite ? "DELETE" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            food_id: food.id,
          }),
        }
      );

      if (!response) {
        alert("Please login again");
        return;
      }

      const data = await getResponseData(response);

      console.log("Favourite Status:", response.status);
      console.log("Favourite Response:", data);

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.message ||
          "Favourite update failed"
        );
      }

      await fetchFavourites();
    } catch (error) {
      console.error("Favourite Error:", error);
      alert(error.message);
    }
  };

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        authorizedRequest,
        favourites,
        favouriteLoading,
        fetchFavourites,
        toggleFavourite,
        isFavourite,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
