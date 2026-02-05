import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../New_style/First.scss";

function Firstpage() {
  const nav = useNavigate();

  const handleClick = () => {
    nav("/Signup");
  };

  return (
    <div className='first'>
      <h1 className='h'>CINI CLUB</h1>
      <p className='p'>
        Grab your popcorn and get ready for a blockbuster experience! <br />🍿  
        Explore movies, reviews, and your favorite stars right here.
      </p>

      <button className='button'onClick={handleClick}>Click Me!</button>

    </div>
  );
}

export default Firstpage;
