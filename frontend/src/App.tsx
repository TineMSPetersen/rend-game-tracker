import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";
import CharacterSheet from "./pages/CharacterSheet";
import MechList from "./pages/MechList";
import AddCharacter from "./pages/AddCharacter";
import CharacterList from "./pages/CharacterList";
import { useState } from "react";

const App = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [ background, setBackground] = useState("");

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: background ? `url(${background})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundColor: "#f9fafb",
      }}
    >
      <Navbar />
      <div className="flex w-full">
        <Sidebar />
        <div className="w-[70%] mx-auto ml-[max(5vh,25px)] my-8 text-gray-600 text-base">
          <Routes>
            <Route path="/charactersheet/:id" element={<CharacterSheet backendUrl={backendUrl} setBackground={setBackground} />} />
            <Route path="/mechs" element={<MechList backendUrl={backendUrl} />} />
            <Route path="/addcharacter" element={<AddCharacter backendUrl={backendUrl} />} />
            <Route path="/characters" element={<CharacterList backendUrl={backendUrl} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
