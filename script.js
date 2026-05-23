/* DARK MODE */

function toggleDarkMode(){

  document.body.classList.toggle("dark");

}

/* TRIP RECOMMENDATION */

function recommendTrip(){

  let budget =
  document.getElementById("budget").value;

  let result = "";

  if(budget < 5000){

    result = `
    <h2>🌲 Budget Friendly Trip</h2>

    <p><b>Suggested Place:</b> Shimla</p>

    <p><b>Ideal Stay:</b> 3 Days</p>

    <p><b>Food:</b> Chana Madra</p>

    <p><b>Stay:</b> Budget Guest House</p>

    <p><b>Total Budget:</b> ₹4500</p>
    `;

  }

  else if(budget >= 5000 && budget < 12000){

    result = `
    <h2>🏔 Perfect Mid-Range Trip</h2>

    <p><b>Suggested Place:</b> Manali</p>

    <p><b>Ideal Stay:</b> 4 Days</p>

    <p><b>Food:</b> Siddu & Momos</p>

    <p><b>Stay:</b> Snow Valley Resort</p>

    <p><b>Total Budget:</b> ₹9000</p>
    `;

  }

  else{

    result = `
    <h2>🔥 Premium Adventure Trip</h2>

    <p><b>Suggested Place:</b> Ladakh</p>

    <p><b>Ideal Stay:</b> 6 Days</p>

    <p><b>Food:</b> Tibetan Cuisine</p>

    <p><b>Stay:</b> Luxury Camp</p>

    <p><b>Total Budget:</b> ₹18000</p>
    `;

  }

  const recommendationBox =
  document.getElementById("recommendation");

  recommendationBox.innerHTML = result;

  recommendationBox.scrollIntoView({
    behavior:"smooth"
  });

}

/* EXPLORE DETAILS */

function showDetails(place){

let details = {

manali: `
<h2>🏔 Manali Trip</h2>

<h3>📅 Ideal Days</h3>
<p>4 Days / 3 Nights</p>

<h3>💰 Budget</h3>
<p>₹8,000 - ₹12,000</p>

<h3>🍜 Best Food</h3>
<p>Siddu, Trout Fish, Momos</p>

<h3>🏨 Where To Stay</h3>
<p>Zostel Manali, Snow Valley Resort</p>

<h3>📍 Best Places</h3>
<p>Solang Valley, Rohtang Pass, Mall Road</p>

<h3>🌤 Best Time</h3>
<p>October to February</p>
`,

shimla: `
<h2>🌲 Shimla Tour</h2>

<h3>📅 Ideal Days</h3>
<p>3 Days / 2 Nights</p>

<h3>💰 Budget</h3>
<p>₹5,000 - ₹9,000</p>

<h3>🍜 Best Food</h3>
<p>Chana Madra, Babru</p>

<h3>🏨 Where To Stay</h3>
<p>Hotel Combermere, Radisson</p>

<h3>📍 Best Places</h3>
<p>Ridge, Kufri, Mall Road</p>

<h3>🌤 Best Time</h3>
<p>March to June</p>
`,

ladakh: `
<h2>🔥 Ladakh Adventure</h2>

<h3>📅 Ideal Days</h3>
<p>6 Days / 5 Nights</p>

<h3>💰 Budget</h3>
<p>₹18,000 - ₹30,000</p>

<h3>🍜 Best Food</h3>
<p>Thukpa, Butter Tea</p>

<h3>🏨 Where To Stay</h3>
<p>Leh Resort, Pangong Camps</p>

<h3>📍 Best Places</h3>
<p>Pangong Lake, Nubra Valley, Magnetic Hill</p>

<h3>🌤 Best Time</h3>
<p>May to September</p>
`,

goa: `
<h2>🏖 Goa Vacation</h2>

<h3>📅 Ideal Days</h3>
<p>5 Days / 4 Nights</p>

<h3>💰 Budget</h3>
<p>₹10,000 - ₹20,000</p>

<h3>🍜 Best Food</h3>
<p>Seafood, Bebinca</p>

<h3>🏨 Where To Stay</h3>
<p>Beach Resorts, W Hostel</p>

<h3>📍 Best Places</h3>
<p>Baga Beach, Anjuna, Fort Aguada</p>

<h3>🌤 Best Time</h3>
<p>November to February</p>
`,

udaipur: `
<h2>🏰 Udaipur Tour</h2>

<h3>📅 Ideal Days</h3>
<p>3 Days / 2 Nights</p>

<h3>💰 Budget</h3>
<p>₹7,000 - ₹12,000</p>

<h3>🍜 Best Food</h3>
<p>Dal Baati Churma</p>

<h3>🏨 Where To Stay</h3>
<p>Lake Pichola Hotel</p>

<h3>📍 Best Places</h3>
<p>City Palace, Fateh Sagar Lake</p>

<h3>🌤 Best Time</h3>
<p>October to March</p>
`,

kerala: `
<h2>🌴 Kerala Escape</h2>

<h3>📅 Ideal Days</h3>
<p>6 Days / 5 Nights</p>

<h3>💰 Budget</h3>
<p>₹12,000 - ₹20,000</p>

<h3>🍜 Best Food</h3>
<p>Appam, Kerala Sadya</p>

<h3>🏨 Where To Stay</h3>
<p>Backwater Resorts</p>

<h3>📍 Best Places</h3>
<p>Munnar, Alleppey, Kochi</p>

<h3>🌤 Best Time</h3>
<p>September to March</p>
`,

mcleod: `
<h2>🕉 McLeod Ganj</h2>

<h3>📅 Ideal Days</h3>
<p>3 Days / 2 Nights</p>

<h3>💰 Budget</h3>
<p>₹4,000 - ₹7,000</p>

<h3>🍜 Best Food</h3>
<p>Momos, Thukpa</p>

<h3>🏨 Where To Stay</h3>
<p>Zostel, Backpackers Inn</p>

<h3>📍 Best Places</h3>
<p>Triund Trek, Bhagsu Waterfall</p>

<h3>🌤 Best Time</h3>
<p>September to June</p>
`,

kashmir: `
<h2>❄ Kashmir Heaven</h2>

<h3>📅 Ideal Days</h3>
<p>5 Days / 4 Nights</p>

<h3>💰 Budget</h3>
<p>₹10,000 - ₹18,000</p>

<h3>🍜 Best Food</h3>
<p>Rogan Josh, Kahwa</p>

<h3>🏨 Where To Stay</h3>
<p>Houseboats, Srinagar Hotels</p>

<h3>📍 Best Places</h3>
<p>Gulmarg, Dal Lake, Pahalgam</p>

<h3>🌤 Best Time</h3>
<p>March to October</p>
`

};

const detailsBox =
document.getElementById("details");

detailsBox.innerHTML = details[place];

detailsBox.scrollIntoView({
behavior:"smooth"
});

}