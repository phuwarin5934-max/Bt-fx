const chart = LightweightCharts.createChart(
    document.getElementById("chart"),
    {
        width: document.getElementById("chart").clientWidth,
        height: 500,
        layout: {
            background: {
                color: "#111827"
            },
            textColor: "white"
        },
        grid: {
            vertLines: {
                color: "#222"
            },
            horzLines: {
                color: "#222"
            }
        }
    }
);


const candleSeries = chart.addCandlestickSeries();


// ข้อมูลตัวอย่าง (แทนด้วย XAUUSD CSV ภายหลัง)
const candles = [
    {time:"2025-01-01", open:2650, high:2660, low:2640, close:2655},
    {time:"2025-01-02", open:2655, high:2670, low:2650, close:2665},
    {time:"2025-01-03", open:2665, high:2680, low:2655, close:2675},
    {time:"2025-01-04", open:2675, high:2690, low:2660, close:2665},
    {time:"2025-01-05", open:2665, high:2675, low:2645, close:2650},
    {time:"2025-01-06", open:2650, high:2660, low:2635, close:2640},
    {time:"2025-01-07", open:2640, high:2655, low:2630, close:2650}
];


let currentCandle = 0;
let timer = null;


// แสดงแท่งแรก
function showCandle(){

    let visible = candles.slice(0,currentCandle);

    candleSeries.setData(visible);


    document.getElementById("candleNumber").innerText =
        currentCandle;


    if(currentCandle > 0){

        let price =
        candles[currentCandle-1].close;

        document.getElementById("price").innerText =
        price;

    }

}



// Next Candle
document.getElementById("next").onclick = function(){

    if(currentCandle < candles.length){

        currentCandle++;

        showCandle();

    }

};



// Previous Candle
document.getElementById("prev").onclick = function(){

    if(currentCandle > 0){

        currentCandle--;

        showCandle();

    }

};



// เล่นอัตโนมัติ
document.getElementById("play").onclick = function(){

    if(timer) return;


    timer = setInterval(()=>{

        if(currentCandle < candles.length){

            currentCandle++;

            showCandle();

        }else{

            clearInterval(timer);
            timer=null;

        }

    },1000);

};



// หยุด
document.getElementById("pause").onclick = function(){

    clearInterval(timer);

    timer=null;

};



showCandle();
