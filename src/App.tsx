import { useState } from "react";
import SearchForm from "./SearchForm";
import { fetchArticles } from "./services/articleService";
import { Article } from "./types/article";
import ArticleList from "./ArticleList";

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);

  const handleSearch = async (newTopic: string) => {
    const data = await fetchArticles(newTopic);
    setArticles(data.hits);
  };

  return (
    <div>
      <SearchForm onSearch={handleSearch} />
      {articles.length > 0 && <ArticleList items={articles} />}
    </div>
  );
}

// import { useState } from "react";

// import ClickTracker from "./ClickTracker";
// import Form from "./Form";

// export default function App() {
//   const [clicks, setClicks] = useState(0);

//   const updateClicks = (incrementBy: number) => {
//     setClicks(clicks + incrementBy);
//   };

//   const handleFormSubmit = (name: string) => {
//     console.log(name);
//   };

//   return (
//     <>
//       <ClickTracker value={clicks} onUpdate={updateClicks} />
//       <ClickTracker value={clicks} onUpdate={updateClicks} />
//       <Form onSubmit={handleFormSubmit} />
//     </>
//   );
// }
