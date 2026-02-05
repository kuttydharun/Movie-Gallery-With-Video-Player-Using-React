import React, { useState, useRef } from "react";
import "../New_style/Home.scss";
import Nav from "../Project/Nav";

const movies = [
  { title: "Kumki2", hero: "Mathi", poster: "/Image/Kumki2.png", video: "/Videos/Kumki2.mp4" },
  { title: "96", hero: "Vijay Sethupathi", poster: "/Image/96.png", video: "/Videos/96.mp4" },
  { title: "Amaran", hero: "Sivakarthikeyan", poster: "/Image/Amaran.png", video: "/Videos/Amaran.mp4" },
  { title: "Bison", hero: "Dhruv Vikram", poster: "/Image/Bison.png", video: "/Videos/Bison.mp4" },
  { title: "Sillunu Oru Kadhal", hero: "Suriya", poster: "/Image/Chillunu oru kathal.png", video: "/Videos/Chillunu oru kathal.mp4" },
  { title: "Dute", hero: "Pradeep", poster: "/Image/Dute.png", video: "/Videos/Dute.mp4" },
  { title: "Idlykadai", hero: "Dhanush", poster: "/Image/Idlykadai.png", video: "/Videos/Idlykadai.mp4" },
  { title: "Jai Beem", hero: "Suriya", poster: "/Image/Jaibeem.png", video: "/Videos/Jai beem.mp4" },
  { title: "Retro", hero: "Suriya", poster: "/Image/Retro.png", video: "/Videos/Retro.mp4" },
  { title: "Maman", hero: "Soori", poster: "/Image/manan.png", video: "/Videos/Maman.mp4" },
  { title: "Coolie", hero: "Rajinikanth", poster: "/Image/Coolie.png", video: "/Videos/Coolie.mp4" },
  { title: "IPL", hero: "TTF Vasan", poster: "/Image/IPL.jpg", video: "/Videos/IPL.mp4" },
  { title: "Jayam", hero: "Ravi", poster: "/Image/Jayam.png", video: "/Videos/Jayam.mp4" },
  { title: "Joe", hero: "Rio Raj", poster: "/Image/Joe.png", video: "/Videos/jeo.mp4" },
  { title: "Sarkar", hero: "Vijay", poster: "/Image/Sarkar.png", video: "/Videos/Sarkar.mp4" },
  { title: "Master", hero: "Vijay", poster: "/Image/Master.png", video: "/Videos/Master.mp4" },
  { title: "Beast", hero: "Vijay", poster: "/Image/Beast.png", video: "/Videos/Beast.mp4" },
  { title: "Leo", hero: "Vijay", poster: "/Image/LEO.png", video: "/Videos/LEO.mp4" },
  { title: "Mersal", hero: "Vijay", poster: "/Image/Mersal.png", video: "/Videos/Mersal.mp4" },
  { title: "Ghilli", hero: "Vijay", poster: "/Image/Gilli.png", video: "/Videos/Ghilli.mp4" },
  { title: "Theri", hero: "Vijay", poster: "/Image/Theri.png", video: "/Videos/Theri.mp4" },
  { title: "Bigil", hero: "Vijay", poster: "/Image/Bigil.png", video: "/Videos/Bigil.mp4" }
];

const Homepage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [playingIndex, setPlayingIndex] = useState(null);
  const [likes, setLikes] = useState({});
  const videoRef = useRef(null);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPlayingIndex(null);
  };

  const handlePlay = (index) => {
    setPlayingIndex(index);
    setTimeout(() => videoRef.current?.play(), 100);
  };

  const handleLike = (index) => {
    setLikes((prev) => ({
      ...prev,
      [index]: prev[index] ? prev[index] + 1 : 1,
    }));
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home">
      <Nav />

      <input
        className="search"
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={handleSearch}
      />

      <div className="moviecard">
        {filteredMovies.map((movie, index) => (
          <div key={index} className="movie-item">
            {playingIndex === index ? (
              <video ref={videoRef} className="homeimg" src={movie.video} controls />
            ) : (
              <img
                className="homeimg"
                src={movie.poster}
                alt={movie.title}
                onClick={() => handlePlay(index)}
              />
            )}

            
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-hero">Hero: {movie.hero}</p>

            <div className="like-section">
              <button onClick={() => handleLike(index)}>❤️ Like</button>
              <span>{likes[index] || 0} Likes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Homepage;

