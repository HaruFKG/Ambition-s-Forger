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

$("#Jogar").click(function() {
    $("#TelaIn").hide();
    $("#Save").show();
})

// Dados completos do jogo

let saveGame = {
    versao: 1,

    personagem: {},

    progresso: {
        missaoAtual: null,
        missoesConcluidas: [],
        localAtual: null
    },

    inventario: {
        itens: [],
        equipamentos: [],
        ouro: 0,
        prata: 0,
        cobre: 0
    },

    atributos: {},

    habilidades: [],

    configuracoes: {
        volume: 100,
        idioma: "pt-BR"
    }
};


// Exportar save

function exportarSave() {
    const arquivo = new Blob(
        [JSON.stringify(saveGame, null, 4)],
        { type: "application/json" }
    );

    const link = document.createElement("a");
    const url = URL.createObjectURL(arquivo);

    link.href = url;
    link.download = "AmbitionsForger_Save.json";
    link.click();

    URL.revokeObjectURL(url);
}


// Importar save

function importarSave(arquivo) {
    const leitor = new FileReader();

    leitor.onload = function(evento) {
        try {
            const dados = JSON.parse(evento.target.result);

            if (dados.versao !== 1) {
                throw new Error("Versão incompatível");
            }

            saveGame = dados;

            alert("Jogo carregado com sucesso!");

        } catch {
            alert("Não foi possível carregar esse save.");
        }
    };

    leitor.readAsText(arquivo);
}

$("#ImportSave").click(function() {
    const arquivo = $("#ArquivoSave")[0].files[0];

    if (!arquivo) {
        alert("Selecione um arquivo!");
        return;
    }

    importarSave(arquivo);
});
