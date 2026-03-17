import "./App.css";
import photo1 from "./assets/Photos/gun-metal-gray-kal1.webp";
import photo2 from "./assets/Photos/gun-metal-gray-kal2.webp";
import photo3 from "./assets/Photos/gun-metal-gray-kal3.webp";
import photo4 from "./assets/Photos/gun-metal-gray-kal4.webp";
import photo5 from "./assets/Photos/gun-metal-gray-kal5.webp";
import photo6 from "./assets/Photos/gun-metal-gray-kal6.webp";
import photo7 from "./assets/Photos/gun-metal-gray-kal7.webp";
import photo8 from "./assets/Photos/gun-metal-gray-kal8.webp";
import compare from "./assets/Logo/tick.png";
import heart from "./assets/Logo/heart.png";
import discount from "./assets/Logo/discount.png";
import certificate from "./assets/Logo/certificate.png";
import DanielDefense from "./assets/Logo/DanielDefense.png";

function App() {
  return (
    <div className="productPage">
      <div className="gallery">
        <div className="smallPhotos">
          <img src={photo1} alt="photo1"></img>
          <img src={photo2} alt="photo2"></img>
          <img src={photo3} alt="photo3"></img>
          <img src={photo4} alt="photo4"></img>
          <img src={photo5} alt="photo5"></img>
          <img src={photo6} alt="photo6"></img>
          <img src={photo7} alt="photo7"></img>
          <img src={photo8} alt="photo8"></img>
        </div>
        <div className="bigPhoto">
          <img src={photo1} alt="bigphoto1" className="mainImg"></img>
          <img src={DanielDefense} alt="danieldefense" className="logo"></img>
        </div>
      </div>
      <div className="info">
        <p className="text">
          Оружейный магазин &gt; AR оружие &gt; AR-15 &gt; AR-15 Daniel Defense
          &gt;
        </p>
        <p className="text">
          Карабин Daniel Defense DDM4 V7 PRO GUN METAL GRAY кал.223Rem 18"
        </p>
        <h2>
          Карабин Daniel Defense DDM4 V7 PRO GUN METAL GRAY кал.223Rem 18"
        </h2>
        <div className="articleRow">
          <span>Артикул: 0212809385047</span>
          <span className="review">Оставить отзыв</span>
        </div>
        <div className="priceRow">
          <p className="price">197 460 грн</p>
          <div className="icons">
            <div className="iconItem">
              <img src={compare} />
              <span>К сравнению</span>
            </div>
            <div className="iconItem">
              <img src={heart} />
              <span>В желания</span>
            </div>
          </div>
        </div>
        <p className="stock">В наличии</p>
        <div className="iconItem">
          <img src={discount} />
          <span>Войти ➔ Скидка 5% для зарегистрированных</span>
        </div>
        <div className="buyBlock">
          <div className="count">
            <button>-</button>
            <span>1</span>
            <button>+</button>
          </div>
          <button className="buyBtn">Купить</button>
          <button className="oneClick">Заказать в 1 клик</button>
        </div>
        <div className="giftBlock">
          <img src={certificate} alt="gift" />
          <div className="giftText">
            <p className="giftTitle">Подарок</p>
            <p>Сертификат на тренировку "Все включено"</p>
            <div className="giftPrice">
              <span className="oldPrice">4 000 грн</span>
              <span className="free">бесплатно</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
