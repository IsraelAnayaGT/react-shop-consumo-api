import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@styles/golabal.css";
import Layout from "@containers/Layout";
import Login from "@pages/Login";
import RecoveryPassword from "@pages/RecoveryPassword";
import Home from "@pages/Home";
import NotFound from "@pages/NotFound";
import Chekout from "@pages/Checkout";
import CreateAccount from "@pages/CreateAccount";
import MyAccount from "@pages/MyAccount";
import NewPassword from "@pages/NewPassword";
import Orders from "@pages/Orders";
import PasswordRecovery from "@pages/PasswordRecovery";
import AppContext from "../context/AppContext";
import useInitialState from '../hooks/useInitialStage';
import SendEmail from "@pages/SendEmail";

const App = () => {
  const initialState = useInitialState();
  return (
  <AppContext.Provider value={initialState}>
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<Chekout />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/my-account" element={<MyAccount />} />
          <Route path="/new-password" element={<NewPassword />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/password-recovery" element={<PasswordRecovery />} />
          <Route path="/send-email" element={<SendEmail />} />
          <Route path="/recovery-password" element={<RecoveryPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </AppContext.Provider>
  );
};

export default App;
