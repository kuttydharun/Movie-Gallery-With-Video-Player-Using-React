import React, { useState, useRef } from "react";
import "../New_style/Serial.scss";

const sportsData = [
  {
    title: "RCB (vs) CSK",
    poster: "/Image/Sports/rcb vs csk.png",
    video: "/Videos/Sports/rcb vs csk.mp4"
  },
  {
    title: "DC (vs) PBKS",
    poster: "public/Image/Sports/dc vds pbks.png",
    video: "public/Videos/Sports/dc vs pbks.mp4"
  },
  {
    title: "KKR (vs) SRH",
    poster: "/Image/Sports/kkr vs srh.png",
    video: "/Videos/Sports/kkr vs srh.mp4"
  },
  {
    title: "RR (vs) LSG",
    poster: "/Image/Sports/rr vs lsg.png",
    video: "/Videos/Sports/rr vs lsg.mp4"
  },
  {
    title: "GT (vs) MI",
    poster: "/Image/Sports/gt vs mi.png",
    video: "/Videos/Sports/gt vs mi.mp4"
  },
  {
    title: "PBKS (vs) RCB",
    poster: "/Image/Sports/pbks vs rcb.png",
    video: "/Videos/Sports/pbks vs rcb.mp4"
  },
  {
    title: "CSK (vs) GT",
    poster: "/Image/Sports/csk vs gt.png",
    video: "/Videos/Sports/gt vs csk.mp4"
  },
  {
    title: "SRH (vs) MI",
    poster: "/Image/Sports/srh vs mi.png",
    video: "/Videos/Sports/srh vs mi.mp4"
  },
  {
    title: "RCB (vs) KKR",
    poster: "/Image/Sports/rcb vs kkr.png",
    video: "/Videos/Sports/rcb vs kkr.mp4"
  },
  {
    title: "Champion CSK",
    poster: "/Image/Sports/Champiyan.png",
    video: "/Videos/Sports/csk champiyan.mp4"
  }
];

const Sports = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [playingIndex, setPlayingIndex] = useState(null);
  const [likes, setLikes] = useState({});
  const videoRef = useRef(null);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
    setPlayingIndex(null);
  };

  const handlePlay = (index) => {
    setPlayingIndex(index);
    setTimeout(() => videoRef.current?.play(), 100);
  };

  const handleLike = (index) => {
    setLikes((prev) => ({
      ...prev,
      [index]: prev[index] ? prev[index] + 1 : 1
    }));
  };

  const filteredSports = sportsData.filter((item) =>
    item.title.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="sdiv">
      <h1 className="sh1">Sports</h1>

      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search Sports..."
        className="search-box"
      />

      <div className="moviecard">
        {filteredSports.map((item, index) => (
          <div key={index} className="movie-item">
            {playingIndex === index ? (
              <video
                className="homeimg"
                ref={videoRef}
                src={item.video}
                controls
              />
            ) : (
              <img
                className="homeimg"
                src={item.poster}
                alt={item.title}
                onClick={() => handlePlay(index)}
              />
            )}

         
            <h3 className="movie-title">{item.title}</h3>

         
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

export default Sports;
