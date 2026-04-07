import { useEffect, useState } from "react";

function Clock(){
  const [vaqt, setVaqt]= useState(new Date().toLocaleTimeString());
  
  useEffect (() => {
    // 1. Har 1 soniyada ishlaydigan taymer o'rnatamiz
    const interval = setInterval(() => {
      setVaqt(new Date().toLocaleTimeString());
      console.log("Soat yangilandi!");
    }, 1000);
    // 2. Tozalash (Cleanup) funksiyasi
    // Komponent o'chganda taymerni ham to'xtatish kerak (xotirani tejash uchun)
    return () => clearInterval(interval);
  }, []); // Bo'sh massiv: faqat 1 marta (sahifa ochilganda) ishga tushadi
  
  function Color(){
    const r1=Math.ceil(Math.random()*255)
    const r2=Math.ceil(Math.random()*255)
    const r3=Math.ceil(Math.random()*255)
    document.getElementById('cant').style.backgroundColor=`rgba(${r1},${r2},${r3},0.5)`
    document.getElementById('cant').style.boxShadow=`-20px 0 0 rgb(${r3},${r2},${r1})`
    document.getElementById('matn').style.color=`rgb(${r2},${r1},${r3})`
    document.getElementById('soat').style.color=`rgb(${r3},${r2},${r1})`
  }
  return (
    <div id="cant" style={{
      textAlign: 'center', 
      marginTop: '50px', 
      padding: '20px', 
      background: '#282c34', 
      color: 'white', 
      borderRadius: '15px',
      display: 'inline-block'
    }}>
      <h1 id="matn">Hozirgi vaqt:</h1>
      <h2 id="soat" style={{ fontSize: '58px', color: '#61dafb', fontWeight:'700' }}>{vaqt}</h2>
      <button onClick={Color}>Color</button>
    </div>
  );
}
export default Clock;