import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./state/store.ts";
import Header from "./components/Header/Header";
import Main from "./pages/Main";
import ApiPage from "./pages/ApiPage";
import ErrorPage from "./pages/ErrorPage";
import "./App.css";
import Error404 from "./pages/Error404.tsx";
import FallbackErrorPage from "./pages/FallbackErrorPage.tsx";
import { ErrorBoundary } from "react-error-boundary";
import TestError from "./pages/TestError.tsx";

const App = () => {
  return (
    <div className="test">
      <Provider store={store}>
        <BrowserRouter>
          <div className="header-container">
            <Header />
          </div>
          <ErrorBoundary FallbackComponent={FallbackErrorPage}>
            <div className="app-container">
              <Routes>
                <Route path="/" element={<Main />}></Route>
                <Route path="/apipage" element={<ApiPage />}></Route>
                <Route path="*" element={<Error404 />}></Route>
                <Route path="/error" element={<ErrorPage />}></Route>
                <Route path="/errorpage" element={<TestError />}></Route>
              </Routes>
            </div>
          </ErrorBoundary>
        </BrowserRouter>
      </Provider>
    </div>
  );
};

export default App;
