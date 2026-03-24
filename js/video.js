//create variables for the video and volume_display
var video = document.querySelector("#player1");
var volume_display = document.querySelector("#volumeDisplay");


window.addEventListener("load", function() {
    console.log("Hi")
})

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	volume_display.innerHTML = video.volume *100 + "%"
})


document.querySelector("#pause").addEventListener("click", function() {
    console.log("Pause Video");
    video.pause();
})


document.querySelector("#vintage").addEventListener("click", function() {
    console.log("In setStyle");
    video.classList.add("oldSchool");
})

function skip() {
	console.log("In Skip");
	console.log("Duration: " + video.duration + " seconds");
	console.log("current location is " + video.currentTime)
	newTime = video.currentTime + 20
	if (newTime > video.duration){
		console.log("Exceeded length")
		newTime = 0
		video.pause()
	}
	video.currentTime = newTime
	console.log("current location is " + video.currentTime)
}

document.querySelector("#skip").addEventListener("click", skip)

document.querySelector("#slower").addEventListener("click", function() {
    console.log("In slower");
	console.log("current speed is " + video.playBackRate);
	video.playBackRate *= .9;
	console.log("current speed is " + video.playBackRate);
})

document.querySelector("#faster").addEventListener("click", function() {
    console.log("In Faster");
	console.log("current speed is " + video.playBackRate)
	video.playBackRate /= .9
	console.log("current speed is " + video.playBackRate)
})