function timefun(){
    const timeBox = document.querySelector(".root");
    const time1 = new Date();
    const time2 = new Date("2027-01-01T00:00:00");
    const time3 = time2 - time1;
    const days = Math.floor(time3/(1000*60*60*24));
    const hour = Math.floor(time3/(1000*60*60)%24);
    const min = Math.floor(time3/(1000*60)%60);
    const sec = Math.floor(time3/(1000)%60);
    timeBox.innerHTML = `${days} : ${hour} : ${min} : ${sec}`;
}
setInterval(timefun,1000);

const timeBox = document.querySelector(".root");

timeBox.style.display = "flex";
timeBox.style.justifyContent = "center";
timeBox.style.alignItems = "center";
timeBox.style.height = "50vh";
timeBox.style.fontSize = "40px";
timeBox.style.fontWeight = "bold";