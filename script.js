// ====== สร้างแผนที่ ======
var map = L.map('map').setView([13.7563,100.5018],5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
 maxZoom:18
}).addTo(map);

// ====== จุดต้นทาง (กรุงเทพ) → ปลายทาง (สิงคโปร์) ======
let start = [13.7563,100.5018];
let end   = [1.3521,103.8198];

// ====== วาดเส้นทาง (Polyline) ======
var route = L.polyline([start,end],{color:'blue'}).addTo(map);
map.fitBounds(route.getBounds());

// ====== icon รถ ======
var carIcon = L.icon({
 iconUrl: 'https://cdn-icons-png.flaticon.com/512/743/743131.png',
 iconSize: [40,40]
});

// ====== marker รถ ======
let lat = start[0];
let lon = start[1];

let marker = L.marker([lat,lon],{icon:carIcon}).addTo(map);

// ====== ค่าความเร็ว (km/h แบบจำลอง) ======
let speed = 60;

// ====== ฟังก์ชันคำนวณระยะทาง km ======
function distance(lat1,lon1,lat2,lon2){
 const R=6371;
 const dLat=(lat2-lat1)*Math.PI/180;
 const dLon=(lon2-lon1)*Math.PI/180;
 const a=
 Math.sin(dLat/2)*Math.sin(dLat/2)+
 Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*
 Math.sin(dLon/2)*Math.sin(dLon/2);
 return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

// ====== รถวิ่ง + popup realtime ======
setInterval(()=>{

 lat += (end[0]-lat)*0.01;
 lon += (end[1]-lon)*0.01;

 marker.setLatLng([lat,lon]);

 let remain = distance(lat,lon,end[0],end[1]).toFixed(2);

 marker.bindPopup(
  "Tracking: TH001<br>"+
  "สถานะ: กำลังขนส่ง<br>"+
  "ความเร็ว: "+speed+" km/h<br>"+
  "ระยะทางคงเหลือ: "+remain+" km"
 ).openPopup();

},1000);
