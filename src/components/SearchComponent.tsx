import { useState } from "react"

type Props = {
    onSearch : (query : string) => void
}
export default function SearchComponent({onSearch} : Props) {
    const [data, setData] = useState<string>("")
    const handleInput = (e : React.ChangeEvent<HTMLInputElement>) => {
        setData(e.target.value)
    }
    const handleSearch = () =>{
        if(data.trim() === "") return
        onSearch(data)
        setData("")
    }
  return (
    <div className="text-center my-8 mx-0 sm:m-8">
      <input
        className="border p-2 rounded-tl-lg rounded-bl-lg shadow-xl sm:min-w-sm bg-sky-50 "
        type="text"
        placeholder="Search news here..."
        onChange={(e) => handleInput(e)}
        value={data}
      />
      <button
        className="border border-blue-600 p-2 bg-blue-700 rounded-tr-lg rounded-br-lg shadow-lg font-bold text-white"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}
