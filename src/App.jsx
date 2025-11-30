import { useState, useEffect} from 'react'
import './App.css'
import api from "./api";

function App() {

  const [articles, setArticles] = useState([]);

  const [form, setForm] = useState({
    title: "",
    body: "",
    author: ""
  });


   useEffect(()=> {
    fetchArticlesData();
  },[ ]);

  const fetchArticlesData = async () => {
    const res = await api.get("/articles");
    setArticles(res.data);
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();
    await api.post("/articles", {
      article: form
    });
    fetchArticlesData();
  };

  const deleteArticle = async (id) =>{
    await api.delete(`/articles/${id}`);
    fetchArticlesData();
  }
  return (
  <>
    {/* FORM */}
    <form onSubmit={handleSubmit}>
      <input
        placeholder="enter title name"
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="enter the body"
        onChange={(e) =>
          setForm({ ...form, body: e.target.value })
        }
      />

      <input
        placeholder="enter the author"
        onChange={(e) =>
          setForm({ ...form, author: e.target.value })
        }
      />

      <button>Add Article</button>
    </form>

    {/* LIST */}
    {articles.map((article, i) => (
      <div key={article.id}>
        {i + 1}. {article.title}. {article.body}, {article.author}

        <button onClick={() => deleteArticle(article.id)}> delete Article</button>
      </div>
    ))}
  </>
);
}

export default App
