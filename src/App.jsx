import React from "react";
import BeverageCard from "./BeverageCard";

const App = () => {
  const beverageList = [
    {
      image: "americano-foam.jpg",
      name: "Americano with Foam",
      description: "เอสเพรสโซเจือจางด้วยน้ำร้อน ราดด้วยฟองครีม.",
      price: "40 บาท"
    },
    {
      image: "dark-rich-cocoa.jpg",
      name: "Dark and Rich Cocoa",
      description: "เครื่องดื่มช็อกโกแลตเข้มข้นและเข้มข้น เหมาะสำหรับผู้ชื่นชอบช็อกโกแลต.",
      price: "35 บาท"
    },
    {
      image: "fruit-smoothie.jpg",
      name: "Fruit Smoothie",
      description: "ส่วนผสมที่สดชื่นของผลไม้ตามฤดูกาล เหมาะสำหรับการเติมพลังเพื่อสุขภาพ.",
      price: "40 บาท"
    },
    {
      image: "hot-cocoa.jpg",
      name: "Classic Hot Cocoa",
      description: "ช็อกโกแลตร้อนอุ่นสบาย ทำจากช็อกโกแลตเบลเยียมแท้.",
      price: "30 บาท"
    },
    {
      image: "orange-coconut.jpg",
      name: "Orange Coconut Delight",
      description: "ส่วนผสมเขตร้อนของส้มและกะทิ เหมาะสำหรับวันฤดูร้อน.",
      price: "45 บาท"
    },
    {
      image: "orange-juice.jpg",
      name: "Freshly Squeezed Orange Juice",
      description: "น้ำส้มแท้ 100% เริ่มต้นวันใหม่อย่างสดชื่นและมีสุขภาพดี.",
      price: "40 บาท"
    },
    {
      image: "pink-lemonade.jpg",
      name: "Pink Lemonade",
      description: "น้ำมะนาวสีชมพูเปรี้ยวอมหวาน ช่วยดับกระหายได้ดี.",
      price: "40 บาท"
    },
    {
      image: "plan-americano.jpg",
      name: "Classic Americano",
      description: "เอสเพรสโซเจือจางด้วยน้ำร้อน กาแฟเข้มข้นรสชาติกลมกล่อม.",
      price: "30 บาท"
    }
  ];

  return (
    <div
      style={{
        backgroundColor: "#86b7e6ff", // ✅ สีพื้นหลังโทนอุ่น
        minHeight: "100vh", // เต็มจอ
        padding: "20px"
      }}
    >
      <h1 style={{ textAlign: "center", color: "#5b4636" }}>Refresh Cafe</h1>
      <hr style={{ width: "60%", margin: "10px auto 30px auto" }} />

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {beverageList.map((b) => (
          <BeverageCard key={b.name} {...b} />
        ))}
      </div>
    </div>
  );
};

export default App;
