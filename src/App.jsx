import axios from "axios";
import React, { useEffect, useState }  from "react";
import {RiBookmarkLine} from "@remixicon/react";
import {RiHeart2Line} from "@remixicon/react";
import {RiArrowDownLine} from "@remixicon/react";

const API_KEY = "5XFzaBn19fUDs8AWtTiTjgJ1b5umAJS8xFuMXfa9ArOfPK7R5EFjJr21";

const App = () => {
  const [apiData, setApiData] = useState([]);
  const [query, setQuery] = useState("Cars");
  const [search, setSearch] = useState("Cars");
  const [page, setPage] = useState(12);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const { data } = await axios(
          `https://api.pexels.com/v1/search?page=${page}&per_page=6&query=${search}`,
          {
            headers: {
              Authorization: API_KEY,
            },
          }
        );

        if(page === 1){
          setApiData(data.photos);
        } else {
          setApiData((prev) => [...prev, ...data.photos]);
        }

      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    fetchData();
  }, [search, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setApiData([]);
    setSearch(query);
  };

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  // ✅ DOWNLOAD FUNCTION
  const handleDownload = async (url) => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "image.jpg";
      link.click();
    } catch (err) {
      console.log("Download error", err);
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-5xl text-center text-blue-600 font-semibold">
        🎥 Image Gallery :- {search}
      </h2>

      <form className="flex items-center justify-center mt-10" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search value"
          className="outline-0 border-2 border-blue-600 px-10 py-1 rounded-l"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-blue-600 px-5 py-1.5 text-white rounded-r">
          Search
        </button>
      </form>

      <div className="w-full mt-10 grid grid-cols-4 gap-3 place-items-center">
        {
          apiData.map((item,index) => (
            <div key={index} className="h-100 w-75 rounded-2xl hover:scale-105 transition"> 
              <div className="w-full h-full relative group">
                
                <div className="w-full h-full rounded-2xl absolute overflow-hidden">

                  {/* TOP */}
                  <div className="flex justify-between p-4 text-white opacity-0 -translate-y-5 
                  transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button className="border h-10 px-3 rounded-full">Edit</button>
                    <div className="flex gap-3 items-center">
                      <RiBookmarkLine />
                      <RiHeart2Line />
                    </div>
                  </div>

                  {/* BOTTOM */}
                  <div className="absolute bottom-0 w-full flex justify-between p-4 opacity-0 translate-y-5 
                  transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 text-white">

                    <p className="text-sm">{item.photographer}</p>

                    <button 
                      onClick={() => handleDownload(item.src.original)}
                      className="border px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <RiArrowDownLine /> Download
                    </button>

                  </div>

                </div>

                <img src={item?.src?.medium} alt="" className="w-full h-full rounded-2xl object-cover"/>
              </div>
            </div>
          ))
        }
      </div>

      <div className="flex items-center justify-center w-full mt-10">
        <button 
          onClick={loadMore}
          className="bg-blue-600 px-5 py-1.5 text-white rounded"
        >
          {loading ? "Loading..." : "Load more"}
        </button>
      </div>
    </div>
  )
}

export default App;