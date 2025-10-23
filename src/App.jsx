import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "./components/Header";
import GameArea from "./components/GameArea";
import Shop from "./Components/Shop";
import Footer from "./components/Footer";

export default function App() {
 const [coins, setCoins] = useState(0);
 const [coinsPerClick, setCoinsPerClick] = useState(1);
 const [upgradeCost, setUpgradeCost] = useState(10);
 const [multiplierCost, setMultiplierCost] = useState(100);
 const [achievement, setAchievement] = useState("");
 const [message, setMessage] = useState("");

 const level = coinsPerClick;
 const teleportMode = coinsPerClick >= 5;

 useEffect(() => {
   const savedData = JSON.parse(localStorage.getItem("clickQuestData"));
   if (savedData) {
     setCoins(savedData.coins || 0);
     setCoinsPerClick(savedData.coinsPerClick || 1);
     setUpgradeCost(savedData.upgradeCost || 10);
     setMultiplierCost(savedData.multiplierCost || 100); // restore multiplier cost
   }
 }, []);

 useEffect(() => {
   localStorage.setItem(
     "clickQuestData",
     JSON.stringify({ coins, coinsPerClick, upgradeCost, multiplierCost })
   );
 }, [coins, coinsPerClick, upgradeCost, multiplierCost]);

 useEffect(() => {
   if (coins >= 500) setAchievement("🏆 Click Master!");
   else if (coins >= 100) setAchievement("🌟 Rising Star!");
   else if (coins >= 10) setAchievement("🎉 Getting Started!");
 }, [coins]);

 useEffect(() => {
   if (level === 3) {
     setMessage("⚡ Evasive Mode Unlocked: The coin now dodges you!");
     setTimeout(() => setMessage(""), 4000);
   }
 }, [level]);

 useEffect(() => {
   if (teleportMode) {
     setMessage("✨ Teleport Mode Unlocked: The coin vanishes and reappears!");
     setTimeout(() => setMessage(""), 4000);
   }
 }, [teleportMode]);

 // Adding a click sound
 const playClickSound = () => {
   const audio = new Audio("public/birds-in-pet-shop-58663.mp3");
   audio.volume = 0.4;
   audio.play();
 };

 const handleClick = () => {
   playClickSound(); 
   setCoins((prev) => prev + coinsPerClick);
 };

 const handleUpgrade = () => {
   if (coins >= upgradeCost) {
     setCoins((prev) => prev - upgradeCost);
     setCoinsPerClick((prev) => prev + 1);
     setUpgradeCost((prev) => Math.floor(prev * 1.5));
   }
 };

 // Multiplier for the upgrade handler
 const handleMultiplierUpgrade = () => {
   if (coins >= multiplierCost) {
     setCoins((prev) => prev - multiplierCost);
     setCoinsPerClick((prev) => prev * 2);
     setMultiplierCost((prev) => Math.floor(prev * 2.5));
     setMessage("🔥 Multiplier Upgrade! Coins per click doubled!");
     setTimeout(() => setMessage(""), 3000);
   }
 };

 const handleReset = () => {
   setCoins(0);
   setCoinsPerClick(1);
   setUpgradeCost(10);
   setMultiplierCost(100);
   setAchievement("");
   setMessage("");
   localStorage.removeItem("clickQuestData");
 };

 return (
   <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-dark text-white p-4 position-relative">
     <Header coins={coins} coinsPerClick={coinsPerClick} />

     {achievement && (
       <div className="position-absolute top-0 end-0 bg-success text-white px-3 py-2 rounded shadow m-3">
         {achievement}
       </div>
     )}
     {message && (
       <div className="position-absolute top-25 end-0 bg-warning text-dark px-3 py-2 rounded shadow m-3">
         {message}
       </div>
     )}

     <GameArea onClick={handleClick} isEvasive={level >= 3} teleportMode={teleportMode} />
     <Shop
       coins={coins}
       upgradeCost={upgradeCost}
       multiplierCost={multiplierCost}
       onUpgrade={handleUpgrade}
       onMultiplierUpgrade={handleMultiplierUpgrade}
     />
     <Footer onReset={handleReset} />
   </div>
 );
}
