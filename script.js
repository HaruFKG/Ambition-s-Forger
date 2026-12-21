$("#MenuInicio").click(function() {
    $("#começo").hide();
    $("#BemVindo").show();
});

$("#Iniciar").click(function() {
    $("#BemVindo").hide();
    $("#TelaIn").show();
});

$("#CrPers").click(function() {
    $("#TelaIn").hide();
    $("#PersonagemC").show();
})