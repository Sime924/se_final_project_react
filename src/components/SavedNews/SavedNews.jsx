import "./SavedNews.css";

function SavedNews({ currentUser }) {
  return (
    <section className="saved-news">
      <p className="saved-news__label">Saved articles</p>
      <h2 className="saved-news__title">
        {currentUser?.name}, You have 0 saved articles
      </h2>
    </section>
  );
}

export default SavedNews;
