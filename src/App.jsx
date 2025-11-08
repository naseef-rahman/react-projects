import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// import components
import Sample from './pages/Sample';
import Cards from './pages/Cards';
import Myclass from './pages/Myclass';
import Button from './pages/Button';
import Counter from './pages/Counter';
import Bulb from './pages/Bulb';
import Boot from './pages/Boot';
import Products from './pages/Products';
import Profile from './pages/Profile';
import Events from './pages/Events';
import Useeffects from './pages/Useeffects';
import Time from './pages/Time';
import Stopwatch from './pages/Stopwatch';
import Clocks from './pages/Clocks';
import Machine from './pages/Machine';


function App() {
  const [count, setCount] = useState(0);

  const studentname = "naseef";
  const course = "MERN";
  const user = { name: "Ameer", email: "ameer@gmail.com", location: "Kochi" };

const travel=[
   {
      place: "Paris",
      country: "France",
      image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFyaXN8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000",
      description: "The city of love and lights. Famous for the Eiffel Tower.",
    },
    {
      place: "Tokyo",
      country: "Japan",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw1g9WKgmanVA-51X4FrPXTsP6PdHQcSqSYw&s",
      description: "A perfect mix of modern life and traditional culture.",
    },
    {
      place: "Dubai",
      country: "UAE",
      image: "https://deih43ym53wif.cloudfront.net/dubai-palm-jumeirah-island-shutterstock_1291548640.jpg_3ab124c2b9.jpg",
      description: "Luxury city with futuristic buildings and golden deserts.",
    },
    {
      place: "Sydney",
      country: "Australia",
      image: "https://cdn.britannica.com/96/100196-050-C92064E0/Sydney-Opera-House-Port-Jackson.jpg",
      description: "Home to the famous Opera House and beautiful beaches.",
    },
  ];

  // parent function
  function showmessage() {
    alert("hello from parent!");
  }

  return (
    <>
      {/* <Sample name="naseef" />
      <Cards score={85} isPassed={true} />
      <Myclass name={studentname} courseEg={course} />
      <Button name="naseefrahma" group="yes" />
      <Counter isLoggedIn={false} />
      <Bulb />
      <Boot name="rahul" age={21} course="mern" />

      <div className="container mt-4">
        <h2 className="text-center mb-3">User Profile</h2>
        <Products info={user} />
      </div>

      <div>
        <h2>Parent and Child Function with Counter</h2>
        <Profile onclickfunction={showmessage} initialValue={10} incrementStep={5} />
      </div>
      <Events/>
      <Useeffects/>
      <Time/>
      <Stopwatch/>
      <Clocks/> */}
      <Machine travel={travel}/>
    </>
  );
}

export default App;
