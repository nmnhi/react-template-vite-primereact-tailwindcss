import { Moon, Sun } from "lucide-react";
import { Button } from "primereact/button";
import { useEffect, useState } from "react";

const App = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 min-h-screen w-full">
      <Button onClick={toggleTheme}>
        {theme === "light" ? <Moon /> : <Sun />}
      </Button>
    </div>
  );
};

export default App;
