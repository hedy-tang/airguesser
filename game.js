// EPA daily PM2.5 AQI at Seattle–10th & Weller (53-033-0030). See README for records.
const rounds = [
  {
    name: 'Queen Anne Hill', date: 'Aug 2, 2022', aqi: 36, category: 'Good',
    image: 'kinnear.jpg', alt: 'The Space Needle and downtown towers under a blue sky',
    author: 'SounderBruce', source: 'Downtown_Seattle_skyline_from_W_Kinnear_Place,_Aug_2022.jpg',
    tip: 'Check local air quality before heading outdoors.'
  },
  {
    name: 'Kerry Park', date: 'Aug 20, 2023', aqi: 127, category: 'Unhealthy for sensitive groups',
    image: 'kerry-park.jpg', alt: 'The Space Needle stands out against a hazy skyline',
    author: 'SounderBruce', source: 'Seattle_skyline_from_Kerry_Park_under_wildfire_smoke,_August_2023.jpg',
    tip: 'Sensitive groups should reduce prolonged or heavy outdoor activity.'
  },
  {
    name: 'Elliott Bay', date: 'Jul 25, 2022', aqi: 54, category: 'Moderate',
    image: 'elliott-bay.jpg', alt: 'Downtown high-rises and the waterfront seen across Elliott Bay',
    author: 'Joe Mabel', source: 'Seattle_-_Downtown_skyline_from_Elliott_Bay_2022-07-25.jpg',
    tip: 'Unusually sensitive people may want to reduce prolonged outdoor exertion.'
  },
  {
    name: 'Dr. José Rizal Bridge', date: 'Sep 11, 2020', aqi: 207, category: 'Very unhealthy',
    image: 'rizal-bridge.jpg', alt: 'A highway leading toward faint skyscrapers in thick smoke',
    author: 'SounderBruce', source: 'Smokey_skyline_view_of_Downtown_Seattle_from_Rizal_Bridge_-_Sept_11,_2020.jpg',
    tip: 'Stay in cleaner indoor air when possible and avoid strenuous outdoor activity.'
  },
  {
    name: 'SODO Station', date: 'Sep 10, 2022', aqi: 123, category: 'Unhealthy for sensitive groups',
    image: 'sodo-station.jpg', alt: 'Light rail tracks stretching toward a hazy downtown Seattle',
    author: 'Buidhe', source: 'Haze_at_Sodo_Station,_10_September_2022.jpg',
    tip: 'Sensitive groups should reduce prolonged or heavy outdoor activity.'
  }
];
const $ = id => document.getElementById(id);
let index = 0, score = 0, state = 'guess';
function showRound(){
  state = 'guess';
  const r = rounds[index];
  $('round').textContent = `Round ${index + 1} / ${rounds.length}`;
  $('scene').src = 'images/' + r.image;
  $('scene').alt = r.alt;
  $('credit').textContent = r.author;
  $('credit').href = 'https://commons.wikimedia.org/wiki/File:' + r.source;
  $('slider').value = 100;
  $('slider').disabled = false;
  $('value').textContent = '100';
  $('result').textContent = '';
  $('action').textContent = 'Lock in guess →';
}
$('slider').addEventListener('input', () => $('value').textContent = $('slider').value);
$('action').addEventListener('click', () => {
  if (state === 'guess') {
    const r = rounds[index], guess = Number($('slider').value);
    const points = Math.max(0, 100-Math.abs(guess-r.aqi));
    score += points;
    const summary = document.createElement('strong');
    summary.textContent = `AQI ${r.aqi} · ${r.category} · +${points} points`;
    $('result').replaceChildren(summary, `${r.name} · ${r.date}. ${r.tip}`);
    $('slider').disabled = true;
    state = 'reveal';
    $('action').textContent = index === rounds.length - 1 ? 'See results →' : 'Next round →';
  } else if (state === 'finished') {
    index = 0; score = 0; showRound();
  } else if (index < rounds.length - 1) {
    index++; showRound();
  } else {
    $('result').textContent = 'Game complete! Your score is ' + score + ' / ' + rounds.length * 100 + '.';
    $('action').textContent = 'Play again';
    state = 'finished';
  }
});
showRound();
