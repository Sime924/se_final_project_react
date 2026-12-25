import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import "./App.css";
import { searchNews } from "./utils/api";

import LoginModal from "./components/LoginModal/LoginModal";
import RegisterModal from "./components/RegisterModal/RegisterModal";
import RegistrationCompleteModal from "./components/RegistrationCompleteModal/RegistrationCompleteModal";

/* STEP 3 (a) — two import changes:

   1. On line 2, add Navigate to the react-router-dom import:
      import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

   2. Add this new import right below this note:
      import SavedNews from "./components/SavedNews/SavedNews";
*/

function App() {
  const [articles, setArticles] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [visibleCount, setVisibleCount] = useState(3);

  const [activeModal, setActiveModal] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showRegistrationCompleteModal, setShowRegistrationCompleteModal] =
    useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleSearch = async (query) => {
    setHasSearched(true);
    setIsSearching(true);
    setSearchError("");
    setVisibleCount(3);
    try {
      const data = await searchNews(query);
      setArticles(data.articles || []);
    } catch (err) {
      setSearchError("Could not fetch news.Try again.");
      setArticles([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const handleOnSwitchToLogin = () => {
    setShowLoginModal(true);
    setShowRegisterModal(false);
  };

  const handleOnSwitchToRegister = () => {
    setShowRegisterModal(true);
    setShowLoginModal(false);
  };

  const handleOpenLoginModal = () => {
    setShowLoginModal(true);
  };

  const handleOpenRegisterModal = () => {
    setShowRegisterModal(true);
  };
  const handleOpenRegistrationCompleteModal = () => {
    setShowRegistrationCompleteModal(true);
  };

  const handleCloseActiveModal = () => {
    setShowLoginModal(false);
    setShowRegisterModal(false);
    setShowRegistrationCompleteModal(false);
  };

  // RegisterModal passes { email, password, username }.
  // Add a parameter here when you call your register API in auth.js.
  const handleRegister = () => {
    setShowRegisterModal(false);
    handleOpenRegistrationCompleteModal();
  };

  const handleSignIn = ({ email }) => {
    setCurrentUser({ name: email.split("@")[0] });
    setIsLoggedIn(true);
    handleCloseActiveModal();
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="app">
        <Header
          handleOpenLoginModal={handleOpenLoginModal}
          handleOpenRegisterModal={handleOpenRegisterModal}
          onSearch={handleSearch}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Main
                articles={articles}
                isSearching={isSearching}
                searchError={searchError}
                hasSearched={hasSearched}
                visibleCount={visibleCount}
                onShowMore={handleShowMore}
              />
            }
          />
          <Route
            path="/saved-news"
            element={<div>Saved News Page - Coming Soon!</div>}
          />
          {/* STEP 3 (b) — in the /saved-news Route just above, replace the
              element={<div>Saved News Page - Coming Soon!</div>} line with:

              element={
                isLoggedIn ? (
                  <SavedNews currentUser={currentUser} />
                ) : (
                  <Navigate to="/" replace />
                )
              }

              Signed in  -> show the profile page.
              Signed out -> send them back to the home page. */}
        </Routes>
        <Footer />
        {showLoginModal && (
          <LoginModal
            isOpen={showLoginModal}
            onClose={handleCloseActiveModal}
            onSwitchToRegister={handleOnSwitchToRegister}
            handleSignIn={handleSignIn}
          />
        )}

        {showRegisterModal && (
          <RegisterModal
            isOpen={showRegisterModal}
            onClose={handleCloseActiveModal}
            handleOnSwitchToLogin={handleOnSwitchToLogin}
            handleRegister={handleRegister}
          />
        )}

        {showRegistrationCompleteModal && (
          <RegistrationCompleteModal
            isOpen={showRegistrationCompleteModal}
            onClose={handleCloseActiveModal}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
