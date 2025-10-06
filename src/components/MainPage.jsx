// MainPage.js
import React from "react";
import MainComponent from "./MainComponent";
import { Header } from "./Header";
import { TokenList } from "./TokenList";
import TokenDetail from "./TokenDetail";
import Footer from "./Footer";
import "./style.css";

const MainPage = () => {
  return (
    <div>
      <Header />
      <div className="main-content">
        <div className="token-list-container">
          <TokenList />
        </div>
        <div className="token-detail-wrapper">
          <TokenDetail />
        </div>
      </div>
      <MainComponent />
      <Footer />
    </div>
  );
};

export default MainPage;
