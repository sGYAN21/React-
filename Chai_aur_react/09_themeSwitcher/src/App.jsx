import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { ThemeContext } from "./contexts/theme";
import { useEffect } from "react";
import ThemeBtn from "./components/ThemeBtn";
import Card from "./components/card";

function App() {
  const [themeMode, setThemeMode] = useState("light");

        const lightTheme = () => {
          setThemeMode("light");
        };
          const darkTheme = () => {
          setThemeMode("dark");
        };
        useEffect(()=>{
          document.querySelector('html').classList.remove("light","dark")
          document.querySelector('html').classList.add(themeMode)
        },[themeMode])
  return (
    <ThemeContext value={{ themeMode, darkTheme, lightTheme }}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
           <ThemeBtn/>
          </div>

          <div className="w-full max-w-sm mx-auto"><Card/></div>
        </div>
      </div>
    </ThemeContext>
  );
}

export default App;
