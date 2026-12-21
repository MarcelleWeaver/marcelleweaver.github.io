
import { BrowserRouter, Routes, Route,HashRouter } from "react-router";
import AboutMe from "./aboutMe";
import Art from "./art";
import Design from "./design";
import ModuleTemplate from "./modulesTemplate";

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route  path="/" element={<Art />} />
                    <Route  path="/art" element={<Art />} />

                    <Route  path="/design" element={<Design />} />
                    <Route  path="/aboutMe" element={<AboutMe />} />
                    <Route  path="/modulesTemplate" element={<ModuleTemplate />} />

                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;