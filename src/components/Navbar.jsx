import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  
  const routes = [
    { path: "/", label: "Todo" },
    { path: "/carousel", label: "Carousel" },
    { path: "/tabs", label: "Tabs" },
    { path: "/progress", label: "Progress" },
    { path: "/accordion", label: "Accordion" },
    { path: "/InfinitePage", label: "Infinite" },
  ];

  return (
    <div style={{ display: "flex", gap: "10px", padding: "10px", flexWrap: "wrap" }}>
      {routes.map((route) => (
        <button
          key={route.path}
          onClick={() => navigate(route.path)}
        >
          {route.label}
        </button>
      ))}
    </div>
  );
}

export default Navbar;