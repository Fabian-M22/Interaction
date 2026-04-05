$(document).on("mousemove", function(event){
    var mouseX = event.pageX;
    var mouseY = event.pageY;

    $("#mouse-follow").css("left", mouseX)
    $("#mouse-follow").css("top", mouseY)

    $("#mouse-pos")
    .html("mouseX: " + mouseX + "mouseY: " + mouseY)
    console.log("mousex: " + mouseX)
    console.log("mousey: " + mouseY)

    if (mouseX < 480){
        $(".hidden1").css("display", "block");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $(".landing-page").css("display", "none");
    }

    if (mouseX > 480 && mouseX < 1080){
        $(".landing-page").css("display", "none");
        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "block");
        $(".hidden3").css("display", "none");
    }

    if (mouseX > 1080 && mouseX < 1560){
        $(".landing-page").css("display", "none");
        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "block");
    }

    if (mouseY < 300 || mouseX > 1560){
        $("body").css("background-color", "white");
        $(".landing-page").css("display", "block");

        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $("#Date").css("font-size", "12pt");
        $("#Location1").css("font-size", "12pt");
        $("#Location2").css("font-size", "12pt");
        $("#Department").css("font-size", "12pt");
    }

    if (mouseY > 629 && mouseY < 700){
        $("body").css("background-color", "white");
        $(".landing-page").css("display", "block");

        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $("#Date").css("font-size", "20pt");
        $("#Location1").css("font-size", "12pt");
        $("#Location2").css("font-size", "12pt");
        $("#Department").css("font-size", "12pt");
    }
    if (mouseY > 699 && mouseY < 770){
        $("body").css("background-color", "white");
        $(".landing-page").css("display", "block");

        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $("#Date").css("font-size", "12pt");
        $("#Location1").css("font-size", "20pt");
        $("#Location2").css("font-size", "12pt");
        $("#Department").css("font-size", "12pt");
    }
    if (mouseY > 769 && mouseY < 840){
        $("body").css("background-color", "white");
        $(".landing-page").css("display", "block");

        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $("#Date").css("font-size", "12pt");
        $("#Location1").css("font-size", "12pt");
        $("#Location2").css("font-size", "20pt");
        $("#Department").css("font-size", "12pt");
    }
    if (mouseY > 839 && mouseY < 1080){
        $("body").css("background-color", "white");
        $(".landing-page").css("display", "block");

        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $("#Date").css("font-size", "12pt");
        $("#Location1").css("font-size", "12pt");
        $("#Location2").css("font-size", "12pt");
        $("#Department").css("font-size", "20pt");
    }
})