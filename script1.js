
// History Clear
document.getElementById('history-clear').addEventListener('click', function(event){
    const log_history = document.getElementById('Histori-log');
    log_history.innerText= '';
})

// Load Current day, date, month, year
document.addEventListener('DOMContentLoaded', function(event){
    const now_day = new Date();
    const todays_day = now_day.getDay();
    const week = ['Sat', 'Sun','Mon','Tue','Wed','Thu','Fri'];
    const currentDay = week[todays_day];
    document.getElementById('calender').childNodes[1].innerText = currentDay;
    
    const months_name = ['Jan', 'Feb','Mar','Apr','May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now_month = now_day.getMonth();
    const currentMonth = months_name[now_month];
    document.getElementById('months-in-year').innerText = currentMonth;
    
    const nowDate = now_day.getDate();
    document.getElementById('date-today').innerText = nowDate;

    const year = now_day.getFullYear()
    document.getElementById('year').innerText = year;
    
})

// Color Peaker
const colorArray = ['#FF6347', '#3CB371', '#8A2BE2', '#FF1493', '#00CED1'];
document.getElementById('color-peaker').addEventListener('click', function(event){
    const randomColorIndex = Math.floor(Math.random() * colorArray.length);
    const randomColor = colorArray[randomColorIndex];
    document.body.style.background = randomColor;
})
