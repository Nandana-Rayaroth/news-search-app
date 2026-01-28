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
type Props = {
    newsItems: Article[]
}
export default function NewsCard({newsItems} : Props) {
  return (
    <ul className="grid xl:grid-cols-3 gap-4 lg:grid-cols-2 md:grid-cols-1">
      {newsItems.map((news: Article) => (
        <li className=" p-4 bg-sky-50 shadow-2xl" key={news.title}>
          <h1 className="font-bold text-lg my-2">{news.title}</h1>
          <p className="my-2">{news.description}</p>
          <p className="my-4">{news.publishedAt}</p>
          <a className="text-blue-600 font-bold" href={news.url} target="_blank" rel="noopener noreferrer">
            Read more
          </a>
        </li>
      ))}
    </ul>
  );
}
