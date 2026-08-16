window.addEventListener('message', function(event) {
    if (event.data.type == "open") {
        
        var color = '#2196f3'
        if(event.data.color == 'error') {
            color = '#f44336'
        } else if(event.data.color == 'info' || event.data.color == null ) {
            color = '#101218e6'
        } else if(event.data.color == 'success') {
            color = '#2c9e4d'
        } else if(event.data.color == 'classic') {
            color = '#30475e'
        }                     

        $("#container").show().removeClass("slide-out").addClass("container")
        $("#text").css('background-color' , color)
        $("#text").html(event.data.text)
    } else if (event.data.type == "close") {
        $("#container").removeClass("container").addClass("slide-out")
    } else if (event.data.type == "timerOpen") {
        $("#timerLabel").html(event.data.label || "")
        $("#timerValue").html(formatTimer(event.data.seconds))
        $("#timerValue").toggleClass("timer-warning", event.data.seconds <= 10)
        if (event.data.hint) {
            $("#timerHint").html(event.data.hint).show()
        } else {
            $("#timerHint").hide()
        }
        $("#timerContainer").show().removeClass("timer-out").addClass("timer-in")
    } else if (event.data.type == "timerUpdate") {
        $("#timerValue").html(formatTimer(event.data.seconds))
        $("#timerValue").toggleClass("timer-warning", event.data.seconds <= 10)
    } else if (event.data.type == "timerClose") {
        $("#timerContainer").removeClass("timer-in").addClass("timer-out")
        setTimeout(function() { $("#timerContainer").hide() }, 300)
    } else {
        $("#container").hide()
    }
});

function formatTimer(totalSeconds) {
    totalSeconds = Math.max(0, totalSeconds || 0)
    var minutes = Math.floor(totalSeconds / 60)
    var seconds = totalSeconds % 60
    return (minutes < 10 ? "0" + minutes : minutes) + ":" + (seconds < 10 ? "0" + seconds : seconds)
}