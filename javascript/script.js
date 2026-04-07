$(document).on("mousemove", function(event){
    var mouseX = event.pageX;
    var mouseY = event.pageY;

    $("#mouse-follow").css("left", mouseX)
    $("#mouse-follow").css("top", mouseY)

    $("#mouse-pos")
    .html("mouseX: " + mouseX + "mouseY: " + mouseY)
    console.log("mousex: " + mouseX)
    console.log("mousey: " + mouseY)

    if (mouseX < 400){
        $(".hidden1").css("display", "block");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "none");
        $(".landing-page").css("display", "none");
    }

    if (mouseX > 400 && mouseX < 800){
        $(".landing-page").css("display", "none");
        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "block");
        $(".hidden3").css("display", "none");
    }

    if (mouseX > 800 && mouseX < 1200){
        $(".landing-page").css("display", "none");
        $(".hidden1").css("display", "none");
        $(".hidden2").css("display", "none");
        $(".hidden3").css("display", "block");
    }

    if (mouseY < 300 || mouseX > 1200){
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

    if (mouseY > 550 && mouseY < 610){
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
    if (mouseY > 609 && mouseY < 670){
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
    if (mouseY > 669 && mouseY < 740){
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
    if (mouseY > 740 && mouseY < 1080){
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