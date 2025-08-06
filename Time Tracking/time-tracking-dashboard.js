const data =[
    {
        title:"Work",
        icon: "images/icon-work.svg",
        color:"hsl(15, 100%, 70%)",
        timeframes:{
            daily: {current: 5, previous: 7},
            weekly: {current: 32, previous: 36},
            monthly: {current: 103, previous: 128}, 
        }
    },
    {
        title:"Play",
        icon: "images/icon-play.svg",
        color: "hsl(195, 74%, 62%)",
        timeframes:{
            daily: {current: 1, previous: 2},
            weekly: {current: 10, previous: 8},
            monthly: {current: 23, previous: 29}, 
        }
    },
    {
        title:"Study",
        icon:"images/icon-study.svg",
        color:"hsl(348, 100%, 68%)",
        timeframes:{
            daily: {current: 0, previous: 1},
            weekly: {current: 4, previous: 7},
            monthly: {current: 13, previous: 19}, 
        }
    },
    {
        title:"Exercise",
        icon:"images/icon-exercise.svg",
        color:"hsl(145, 58%, 55%)",
        timeframes:{
            daily: {current: 0, previous: 1},
            weekly: {current: 4, previous: 5},
            monthly: {current: 15, previous: 18}, 
        }
    },
    {
        title:"Social",
        icon:"images/icon-social.svg",
        color:"hsl(264, 64%, 52%)",
        timeframes:{
            daily: {current: 1, previous: 1},
            weekly: {current: 5, previous: 10},
            monthly: {current: 18, previous: 25}, 
        }
    },
    {
        title:"Self Care",
        icon:"images/icon-self-care.svg",
        color:"hsl(43, 84%, 65%)",
        timeframes:{
            daily: {current: 0, previous: 1},
            weekly: {current: 2, previous: 2},
            monthly: {current: 8, previous: 10}, 
        }
    },
];

const timeframes ={
    daily:"Yesterday",
    weekly:"Last Week",
    monthly:"Last Month",
};

const container = document.getElementById("cards-container"); //container HTML deki "cards-container" kısmını seçer(kartların yerleştirileceği alan) 
const buttons = document.querySelectorAll(".filter-btn"); //".filter-btn" sınıfını seçer(daily-weekly-monthly)

let currentPeriod = "weekly"; //uygulamanın ilk açıldığında weekly kısmının gözükmesini sağlar, kullanıcı butona bastığında değişir

function renderCards(period) { //kartların ekrana zaman dilimine gösterilmesini sağlar
  container.innerHTML = ""; //önckei kartları temizler, birikip çoğalmamasını sağlar

  data.forEach(item => { //data dizisindeki her bir nesne için kodları çalıştırır/ item şuanki kart nesnesini gösterir?
    const card = document.createElement("div"); //yeni bir div oluşturur
    card.className = "card"; // oluşturulan div e .card sınıfı uygulanır.(css te tasarlamak için)
    card.style.backgroundColor = item.color; //kartın arkaplanı
    card.style.backgroundImage = `url(${item.icon})`; //ikon urlsi
    card.style.backgroundRepeat = "no-repeat"; // görselin tekrar etmemesini sağlar
    card.style.backgroundPosition = "top right"; // konum
    card.style.backgroundSize = "50px"; //boyut

    card.innerHTML = ` 
      <div class="card__content">
        <div class="card__header"> 
          <h2>${item.title}</h2> 
          <img src="images/icon-ellipsis.svg" width="20">
        </div>
        <h3>${item.timeframes[period].current}hrs</h3>
        <p>${timeframes[period]} - ${item.timeframes[period].previous}hrs</p>
      </div>
    `; // htmldeki kısımlar; 
// card.innerHTML = ...: Oluşturulan kartın içine HTML kodu yerleştirilir.
// item.title: Kartın başlığı (örneğin "Work").
// item.timeframes[period].current: Seçilen döneme göre güncel saat verisi.
// ${timeframes[period]} - ${item.timeframes[period].previous} tanımladığımız timeframes sınıfında ne çağırırsak ona göre "yesterday/last week/last month" aktifleştiren satır
// <img src="icon-ellipsis.svg">: Sağ üstteki üç nokta (options) ikonudur.




    container.appendChild(card);//oluşturulan kartı container içine ekler ve arayüzde gözükür
  });
}


buttons.forEach(button =>{ //.filter-btn sınıfına sahip tüm butonlar, forEach her bir buton ögesini sırayla işle.
    button.addEventListener("click", () => { // tıklandığında fonksiyonu çalıştırır
        buttons.forEach(btn => btn.classList.remove("active")); //  tüm butonlardan "active" sınıfını kaldırır, aynı anda birden fazla butonun aktif görünmesini engeller
        button.classList.add("active"); //tıklanan butona .active sınıfı eklenir(CSS'te), kullanıcı butona bastığında aktifleşir
        renderCards(button.dataset.period);
    });
});

renderCards("weekly"); //sayfanın açılışında kartların weekly verilerini gösterir, ayarlanabilir