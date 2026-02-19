const campoCep = document.querySelector("#cep");
const btnBuscar = document.querySelector("#btnBuscar");
const campoLogradouro = document.querySelector("#logradouro");

const campoBairro = document.querySelector("#bairro");
const campoCidade = document.querySelector("#cidade");
const campoEstado = document.querySelector("#estado");

async function buscarCep() {
    const cep = campoCep.value;

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    const resposta = await fetch(url);
    const dadosCep = await resposta.json();

    SetCamposFormularios(dadosCep);
    console.log(dadosCep);
}

function SetCamposFormularios(dadosCep) {
    campoLogradouro.value = dadosCep.logradouro;
    campoBairro.value = dadosCep.bairro;
    campoCidade.value = dadosCep.localidade;
    campoEstado.value = dadosCep.uf;
}

btnBuscar.addEventListener('click', buscarCep);