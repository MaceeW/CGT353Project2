$(document).ready(function(){

    //open and close the assignment navigation
    $("#menuButton").on("click", function(){
        var isExpanded = $(this).attr("aria-expanded") === "true";

        if (isExpanded)
        {
            $("#assignmentNav").removeClass("open").attr("aria-hidden", "true");
            $("#menuButton").attr("aria-expanded", "false");
        }
        else
        {
            $("#assignmentNav").addClass("open").attr("aria-hidden", "false");
            $("#menuButton").attr("aria-expanded", "true");
        }
    });

    //close the menu on outside click or Escape
    $(document).on("click", function(e){
        var menuBtn = $("#menuButton");
        var nav = $("#assignmentNav");

        if (!menuBtn.is(e.target) && !nav.is(e.target) && nav.has(e.target).length === 0)
        {
            nav.removeClass("open").attr("aria-hidden", "true");
            menuBtn.attr("aria-expanded", "false");
        }
    });

    $(document).on("keydown", function(e){
        if (e.key === "Escape" && $("#menuButton").attr("aria-expanded") === "true")
        {
            $("#assignmentNav").removeClass("open").attr("aria-hidden", "true");
            $("#menuButton").attr("aria-expanded", "false");
            $("#menuButton").focus();
        }
    });

}); //end document ready
