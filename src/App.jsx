import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import InventoryPage from "./components/InventoryPage";
import LandingPage from "./components/LandingPage";

/* SAMPLE PRODUCT DATA */

const productNames = [
  "Rice 5kg",
  "Cooking Oil",
  "Sugar 1kg",
  "Instant Noodles",
  "Canned Sardines",
  "Coffee",
  "Milk Powder",
  "Biscuits",
];

const categories = [
  "Food",
  "Beverage",
  "Canned Goods",
  "Snacks",
  "Household",
];

const generateProducts = () => {

  const data = [];

  for (let i = 1; i <= 50; i++) {

    data.push({
      id: i,
      name: productNames[Math.floor(Math.random() * productNames.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
      price: (Math.random() * 200 + 10).toFixed(2),
      quantity: Math.floor(Math.random() * 50),
    });

  }

  return data;
};

function App() {

  const [products, setProducts] = useState(generateProducts());

  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem("activePage") || "landing";
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  const LOW_STOCK_LIMIT = 10;

  /* DASHBOARD DATA */

  const dashboardData = {
    totalProducts: products.length,
    lowStock: products.filter(p => p.quantity <= LOW_STOCK_LIMIT).length,
    inStock: products.filter(p => p.quantity > LOW_STOCK_LIMIT).length,
    totalValue: products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    ).toFixed(2)
  };

  return (
    <>
      {activePage === "landing" && (
        <LandingPage setActivePage={setActivePage} />
      )}

      {activePage !== "landing" && (

        <div className="flex h-screen overflow-hidden bg-gray-100">

          <Sidebar
            activePage={activePage}
            setActivePage={setActivePage}
            open={sidebarOpen}
            setOpen={setSidebarOpen}
          />

          <div className="flex-1 flex flex-col h-screen overflow-hidden md:ml-0">

            <Navbar
              activePage={activePage}
              setSidebarOpen={setSidebarOpen}
            />

            <main className="flex-1 overflow-y-auto overflow-x-hidden">

              {/* DASHBOARD */}
              {activePage === "dashboard" && (
                <Dashboard
                  dashboardData={dashboardData}
                  products={products}
                  setActivePage={setActivePage}
                />
              )}

              {/* INVENTORY */}
              {activePage === "inventory" && (
                <div className="p-6">
                  <InventoryPage
                    products={products}
                    setProducts={setProducts}
                  />
                </div>
              )}

            </main>

          </div>

        </div>

      )}
    </>
  );
}

export default App;