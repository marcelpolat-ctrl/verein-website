fetch("content/site.json").then(r=>r.json()).then(d=>{
document.getElementById("clubName").textContent=d.verein.name+" · "+d.verein.ort;
document.getElementById("welcome").textContent="Willkommen auf unserer Vereinsseite.";
document.getElementById("newsList").innerHTML=d.news.map(n=>"<p><b>"+n.titel+"</b>: "+n.text+"</p>").join("");
document.getElementById("trainingList").innerHTML=d.verein.training.map(t=>"<p>"+t.titel+" – "+t.zeit+"</p>").join("");
document.getElementById("kontaktBox").innerHTML="E-Mail: "+d.verein.email;
});