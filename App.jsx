import React from 'react'
import DestructuringProps from "./DestructuringProps";
import "./index.css";

export default function App() {
  const name1 = "Sreekanth";
  const age1 = 24;
  const city1 = "Hyderabad";
  const address1 = "Madhapur, Hitech City";
  const email1 = "Sree@gmail.com";
  const phone1 ="9898989898";
    
  const name2 = "Krishna";
  const age2 = 25;
  const city2 = "Salem";
  const address2 = "Chinna Thirupathi";
  const email2 = "krishna@gmail.com";
  const phone2 = "9191919191";
    
  const name3 = "Mahesh";
  const age3 = 26;
  const city3 = "Bangalore";
  const address3 = "Yelenahalli, Begur";
  const email3 = "mahesh@gmail.com";
  const phone3 = "9988776655";
    
  const name4 = "Pavan";
  const age4 = 27;
  const city4 = "Coimbatore";
  const address4 = "Nethaji Road, PN Palayam";
  const email4 = "pavan@gmail.com";
  const phone4 = "9090909090";
    
  const name5 = "Kalyan";
  const age5 = 28;
  const city5 = "Salem2";
  const address5 = "Omalur";
  const email5 = "kalyan@gmail.com";
  const phone5 = "9999988888";
  return (
     <div className="main">
       <h1>Simple React Application</h1>
       <div className="Box-container">
      
      <DestructuringProps name={name1} age={age1} city={city1} address={address1} email={email1} phone={phone1} />
      <DestructuringProps name={name2} age={age2} city={city2} address={address2} email={email2} phone={phone2} />
      <DestructuringProps name={name3} age={age3} city={city3} address={address3} email={email3} phone={phone3} />
      <DestructuringProps name={name4} age={age4} city={city4} address={address4} email={email4} phone={phone4} />
      <DestructuringProps name={name5} age={age5} city={city5} address={address5} email={email5} phone={phone5} />
    </div>
    </div>
  );
}


