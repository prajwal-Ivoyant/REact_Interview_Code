import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";


import "./App.css";



const TodoNxtLvl = lazy(() => import("./components/todoNxtLvl"));
const Corousell = lazy(() => import("./components/carosell"));
const Tabsss = lazy(() => import("./components/tabsss"));
const Progress = lazy(() => import("./components/progress"));
const Accordian = lazy(() => import("./components/Accordian"));
const Infinitepages = lazy(()=> import("./components/infinitepages"))

function App() {
  return (
  <>

  
    <BrowserRouter>
      <Suspense fallback={<h2>Loading page...</h2>}>
        <Routes>
          <Route path="/" element={<TodoNxtLvl />} />
          <Route path="/carousel" element={<Corousell />} />
          <Route path="/tabs" element={<Tabsss />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/accordion" element={<Accordian />} />
          <Route path="/InfinitePage" element={<Infinitepages />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </>
  );
}

export default App;