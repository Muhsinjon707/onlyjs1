//container
const container = document.createElement("div");
container.style.cssText = `
max-width: 1100px;
position: relative;
max-height: 585px;
top: 124px;
left: 165px;
`;

document.body.append(container);

//Header
const header = document.createElement("div");
header.style.cssText = `
text-align: center;
width:540px;
height: 130px;
top: 124px;
left: 450px;
margin: 0 auto; 
`;

container.append(header);

//Title
const elTitle = document.createElement("h1");
elTitle.textContent = "Advanced Statistics";
elTitle.style.cssText = `
 font-family: 'Poppins', sans-serif;
  font-weight: bold;
  font-size: 40px;
  line-height: 48px;
  letter-spacing: -1px;
  color: #34313D;
  margin-top: 20px;
  `;
  header.append(elTitle);

//Subtitle
const subtitle = document.createElement("p");
subtitle.textContent =
  "Track how your links are performing across the web with our advanced statistics dashboard.";
subtitle.style.cssText = `
font-size: 18px;
 font-family: 'Poppins', sans-serif;
font-weight: 500;
top: 64px;
line-height:32px;
letter-spacing: 0.12px;
color: #9E9AA8;
`;

header.append(subtitle);

//Cards container
const cardsContainer = document.createElement("div");
cardsContainer.style.cssText = `
display: flex;
flex-wrap: wrap;
gap: 32px;
top:310px;
left: 165px;
justify-content: center;
margin: 0 auto;
margin-top:32px;
`;

container.append(cardsContainer);

// Card 1
const card1 = document.createElement("div");
card1.style.cssText = `
background-color: white;
border-radius: 5px;
padding: 32px;
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
position: relative;
margin-top: 30px;
width: 300px;
z-index: 1;
`;
cardsContainer.append(card1);


// Card 1 Icon
const iconContainer1 = document.createElement("div");
iconContainer1.style.cssText = `
width: 88px;
height: 88px;
background-color: #3A3054;
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 position: absolute;
 top: -44px; 
 left: 32px;
 `;

 card1.append(iconContainer1);
 
const icon1 = document.createElement("div");
icon1.textContent = "📊";
icon1.style.cssText = `
width: 40px;
height: 40px
top: 24px;
left: 56px;
font-size: 32px
`;

iconContainer1.append(icon1);

const cardTitle1 = document.createElement("h3");
cardTitle1.textContent = "Brand Recognition";
cardTitle1.style.cssText = `
font-family: 'Poppins', sans-serif;
font-weight: bold;
font-size: 22px;
color: #34313D;
line-height: 100% ;
width: 209px;
height: 33px;
top: 121px;
left: 32px;
margin: 40px 0 16px 0;
`;

card1.append(cardTitle1);

const cardDescription1 = document.createElement("p");
cardDescription1.textContent =
  "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.";
cardDescription1.style.cssText = `
font-weight:500;
font-size: 15px;
color:#9E9AA8;
margin: 0;
line-height: 1.6;
letter-spacing: 0px;
`;

card1.append(cardDescription1);

// Card 2
const card2 = document.createElement("div");
card2.style.cssText = `
background-color: white;
border-radius: 5px;
padding: 32px;
z-index: 1;
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
position: relative;
margin-top: 70px;
width: 300px;
`;

cardsContainer.append(card2);

const iconContainer2 = document.createElement("div");
iconContainer2.style.cssText = `
width: 88px;
height: 88px;
background-color: #3A3054;
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 position: absolute;
 top: -44px; 
 left: 32px;
`;

card2.append(iconContainer2);

const icon2 = document.createElement("div");
icon2.textContent = "⚡";
icon2.style.cssText = `
width: 40px;
height: 40px;
top: 24px;
left: 56px;
font-size: 32px;
`;

iconContainer2.append(icon2);

const cardTitle2 = document.createElement("h3");
cardTitle2.textContent = "Detailed Records";
cardTitle2.style.cssText = `
font-family: 'Poppins', sans-serif;
font-weight: bold;
font-size: 22px;
color: #34313D;
line-height: 100%
padding: 32px;
width: 209px;
height: 33px;
top: 121px;
left: 32px;
margin: 40px 0 16px 0;
`;
card2.append(cardTitle2);

const cardDescription2 = document.createElement("p");
cardDescription2.textContent =
  "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.";
cardDescription2.style.cssText = `font-weight:500px;
font-size: 15px;
color:#9E9AA8;
margin: 0;
line-height: 1.6;
letter-spacing: 0px;
`;

card2.append(cardDescription2);

// Card 3
const card3 = document.createElement("div");
card3.style.cssText =
  `
  background-color: white;
border-radius: 5px;
padding: 32px;
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
position: relative;
margin-top: 100px;
width: 300px;
z-index: 1;
  `;
  cardsContainer.append(card3);

const iconContainer3 = document.createElement("div");
iconContainer3.style.cssText = `
 width: 88px;
 height: 88px;
 background-color: #3A3054;
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 position: absolute;
 top: -44px; 
 left: 32px;
  `;

  card3.append(iconContainer3);

const icon3 = document.createElement("div");
icon3.textContent = "🎨";
icon3.style.cssText = `
width: 40px;
height: 40px;
top: 24px;
left: 56px;
font-size: 32px;
`;

iconContainer3.append(icon3);

const cardTitle3 = document.createElement("h3");
cardTitle3.textContent = "Fully Customizable";
cardTitle3.style.cssText = `
font-family: 'Poppins', sans-serif;
font-weight: bold;
font-size: 22px;
color: #34313D;
line-height: 100% ;
width: 209px;
height: 33px;
top: 121px;
left: 32px;
margin: 40px 0 16px 0;
`;
card3.append(cardTitle3);

const cardDescription3 = document.createElement("p");
cardDescription3.textContent =
  "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.";
cardDescription3.style.cssText = `
font-weight:500px;
font-size: 15px;
color:#9E9AA8;
margin: 0;
line-height: 1.6;
letter-spacing: 0px;
`;

card3.append(cardDescription3);

//Line
const line = document.createElement("div");
line.style.cssText = `
position: absolute;
  top: 380px;
  left: 80px;
  width: 80%;
  height: 8px;
  background-color: #2ACFCF;
  z-index: 0 `;
container.append(line);









