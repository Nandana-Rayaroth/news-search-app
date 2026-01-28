import { useEffect, useState } from "react";
import axios from "axios"
import NewsCard from "./NewsCard";
import SearchComponent from "./SearchComponent";

const API_KEY = import.meta.env.VITE_API_KEY;

type Article = {
  source: {
    id: string | null;
    name: string | null;
  };
  author: string | null;
  title: string;
  description: string;
  url: string | undefined;
  urlToImage: string | null;
  publishedAt: string | null;
  content: string | null;
};
type ApiResponse = {
    status: string,
    totalResults: number,
    articles: Article[]
}
export default function FetchComponent() {
    const [news, setNews] = useState<Article[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        const defaultNews = async () => {
            setIsLoading(true)
          try {
            const data = await axios.get<ApiResponse>(
              `https://newsapi.org/v2/everything?q=technology&apiKey=${API_KEY}`,
            );
            setNews(data.data.articles);
          } catch (err) {
            console.error("failed to fetch", err);
          }
          finally{
            setIsLoading(false)
          }
        };
        defaultNews()
    }, [])
    const fetchNews = async (query: string) => {
        try{
            const data = await axios.get(`https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`)
            setNews(data.data.articles)
        }
        catch(err){
            alert("Failed to fetch")
            console.error(err)
        }
    }
    
  return (
    <div>
        <SearchComponent onSearch={fetchNews} />
        {isLoading && <h1 className="text-center font-bold text-2xl m-4 text-blue-500">Loading... </h1>}
      {(!isLoading && news.length === 0) ? (
        <h1 className="text-center text-red-500 font-bold text-2xl m-4">News not found</h1>
      ): (
        <NewsCard newsItems={news}/>
      )}
    </div>
  )
}
