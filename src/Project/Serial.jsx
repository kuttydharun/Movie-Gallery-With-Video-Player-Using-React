import React, { useState, useRef } from "react";
import "../New_style/Serial.scss";

const serialData = [
 {
    title:"Siragadika Assai",
    Derecter:"S.Kumaran",
    Storyby:"Ananda vikadan",
    Staring:"Gomathi Priya,Vetri Vasanth",
    poster:"/Image/Serial img/Sirakadika Assai.png",
    video:"public/Videos/Serial/Seerakadika.mp4"
  },
  {
    title:"Pandiyan Store 2",
    Derecter:"V.C.Ravi,David",
    Storyby:"Priya Thambi",
    Staring:"Stalin Muthu,Nirosha,VJ Kathirvel,Venkat Renganathan,Akash Premkumar,Sathya Sai Krishnan,R.Karuna Vilasini",
    poster:"/Image/Serial img/pandiyan Store.png",
    video:"public/Videos/Serial/pandiyan.mp4"
  },
  {
    title:"Theeyaai oru Theera Kathal",
    Derecter:"Sulaiman K Babu",
    Storyby:"C.U.Muthu selvan",
    Staring:"Vikram Shri,Anjali Baskar",
    poster:"/Image/Serial img/Theeya oru kathal.png",
    video:"public/Videos/Serial/Theera kathal.mp4"
  },
  {
    title:"Aaha Kalyanam",
    Derecter:"Francis Kathiravan",
    Storyby:"Anand Venkat",
    Staring:"Mounika,Vikram Shri,Akshaya Kandamuthan",
    poster:"/Image/Serial img/Aahaa Kalyanam.png",
    video:"public/Videos/Serial/kalyanam.mp4"
  },
  {
    title:"Chinna marumagal",
    Derecter:"Guru Sampath Kumar",
    Storyby:"Ananda vikadan",
    Staring:"Navin Kumar,Swetha",
    poster:"/Image/Serial img/Cihnna Marumagal.png",
    video:"public/Videos/Serial/Chinna.mp4"
  },
  {
    title:"Ayyanar Thunai",
    Derecter:"Ramkumar Das",
    Storyby:"Ananda vikadan",
    Staring:"Madhumitha Hirannaiah",
    poster:"/Image/Serial img/Ayyanar Thunai.png",
    video:"public/Videos/Serial/Ayyanar.mp4"
  },
  {
    title:"Magaley En Marumagaley",
    Derecter:"R. D. Narayanamoorthy",
    Storyby:"Vaspuli",
    Staring:"Varshini Suresh",
    poster:"/Image/Serial img/Magaley en marumagal.png",
    video:"public/Videos/Serial/magaley en magaley.mp4"
  },
  {
    title:"Dhanam",
    Derecter:"N.Manoj Kumar",
    Storyby:"Selvaraj",
    Staring:"Sathya Devarajan",
    poster:"/Image/Serial img/Dhanam.png",
    video:"public/Videos/Serial/Dhanam.mp4"
  },
  {
    title:"Poongatru Thirumbutha",
    Derecter:"Rajan Sundharam",
    Storyby:"Sathish Rajvade",
    Staring:"Shobanaa Uthaman",
    poster:"/Image/Serial img/Poonkattru.png",
    video:"public/Videos/Serial/poonkatru.mp4"
  },
  {
    title:"Kanmani Anbudan",
    Derecter:"V.Sathasivam",
    Storyby:"Vetri",
    Staring:"Navin Vetri,Madhumitha",
    poster:"/Image/Serial img/Kanmani anbudan.png",
    video:"public/Videos/Serial/kanmani.mp4"
  },
  {
    title:"Sindhu Bairavi Kachari Arambam",
    Derecter:"Francis Kathiravan",
    Storyby:"Sahul Priyadharshini Shajagan",
    Staring:"Pavithra B. Naik,Dhiraviam Rajakumaran,Aarthi Subash",
    poster:"/Image/Serial img/Bairavi.png",
    video:"public/Videos/Serial/sinthu.mp4"
  }
];

const Serial = () => {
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

  const filteredSerials = serialData.filter((item) =>
    item.title.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="sdiv">
      <h1 className="sh1">Serial</h1>

      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search Serial..."
        className="search-box"
      />

      <div className="moviecard">
        {filteredSerials.map((item, index) => (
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

export default Serial;


