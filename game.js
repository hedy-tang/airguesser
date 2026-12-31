const rounds = [
  {name:'Clear mountain morning',aqi:24,tip:'Check local air quality before heading outdoors.'},
  {name:'Hazy lake',aqi:78,tip:'Unusually sensitive people may want to reduce prolonged outdoor exertion.'},
  {name:'Smoky city',aqi:148,tip:'Sensitive groups should reduce prolonged or heavy outdoor activity.'},
  {name:'Smoke over the forest',aqi:187,tip:'Limit outdoor exertion. A well-fitting N95 can help reduce smoke particle exposure outdoors.'},
  {name:'Dense valley smoke',aqi:262,tip:'Stay in cleaner indoor air when possible and avoid strenuous outdoor activity.'}
];
const $ = id => document.getElementById(id);
let index = 0, score = 0, state = 'guess';
function showRound(){
  state = 'guess';
  $('round').textContent = 'Round ' + (index+1) + ' / 5';
  $('scene').src = 'images/scene' + (index+1) + '.svg';
  $('scene').alt = 'Illustrated landscape for round ' + (index+1);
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
    $('result').textContent = r.name + ' · Sample AQI ' + r.aqi + ' · +' + points + ' points. ' + r.tip;
    $('slider').disabled = true;
    state = 'reveal';
    $('action').textContent = index === 4 ? 'See results →' : 'Next round →';
  } else if (state === 'finished') {
    index = 0; score = 0; showRound();
  } else if (index < 4) {
    index++; showRound();
  } else {
    $('result').textContent = 'Game complete! Your score is ' + score + ' / 500.';
    $('action').textContent = 'Play again';
    state = 'finished';
  }
});
showRound();
