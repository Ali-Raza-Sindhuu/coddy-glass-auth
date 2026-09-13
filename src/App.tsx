import Login from "./pages/Login";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <ThemeProvider>
      <Login />
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </ThemeProvider>
  );
}

export default App;
