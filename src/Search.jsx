import React, { useState, useContext } from "react";
import { songsData } from "./assets/assets";
import { PlayerContext } from "./Components/Context/PlayerContext";

const Search = () => {
  const [query, setQuery] = useState("");
  const { playWithId } = useContext(PlayerContext);

  const filteredSongs = songsData.filter(song =>
    song.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && filteredSongs.length > 0) {
      playWithId(filteredSongs[0].id);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search songs..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full p-3 bg-[#242424] rounded mb-4 outline-none text-white"
      />

      {query !== "" && filteredSongs.length === 0 && (
        <p className="text-gray-400">No result found</p>
      )}

      {filteredSongs.map(song => (
        <p
          key={song.id}
          onClick={() => playWithId(song.id)}
          className="py-2 cursor-pointer hover:text-green-500"
        >
          {song.name}
        </p>
      ))}
    </div>
  );
};

export default Search;
