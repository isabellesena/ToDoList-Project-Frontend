import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

const ToDoList = lazy(() => import("./components/ToDoList"));
const NewForm = lazy(() => import("./components/NewForm"));
const Welcome = lazy(() => import("./components/Welcome"));
const Login = lazy(() => import("./components/Login"));
const Register = lazy(() => import("./components/Register"));

function App() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/todo" element={<ToDoList />} />
        <Route path="/new" element={<NewForm />} />
      </Routes>
    </Suspense>
  );
}

export default App;
