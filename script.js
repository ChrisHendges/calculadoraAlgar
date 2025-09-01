const res = document.querySelector(".res");
const resExtra = document.querySelector('.resExtra')
const valorPagoInput = document.querySelector("#valorPagoInput")
let contador = 0;

let precosAlgar = [
  {
    id: "blExp1",
    valor: 159.9,
    clicado: false,
    categoria: "blExp",
  },
  {
    id: "blExp2",
    valor: 129.9,
    clicado: false,
    categoria: "blExp",
  },
  {
    id: "blExp3",
    valor: 129.9,
    clicado: false,
    categoria: "blExp",
  },
  {
    id: "blExp4",
    valor: 119.9,
    clicado: false,
    categoria: "blExp",
  },
  {
    id: "blExp5",
    valor: 119.9,
    clicado: false,
    categoria: "blExp",
  },
  {
    id: "blExp6",
    valor: 109.9,
    clicado: false,
    categoria: "blExp",
  },
  {
    id: "blCon1",
    valor: 214.9,
    clicado: false,
    categoria: "blCon",
  },
  {
    id: "blCon2",
    valor: 155.0,
    clicado: false,
    categoria: "blCon",
  },
  {
    id: "blCon3",
    valor: 135.0,
    clicado: false,
    categoria: "blCon",
  },
  {
    id: "blCon4",
    valor: 129.9,
    clicado: false,
    categoria: "blCon",
  },
  {
    id: "mvFatEx1",
    valor: 145.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvFatEx2",
    valor: 85.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvFatEx3",
    valor: 50.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvFatEx4",
    valor: 40.0,
    clicado: false,
    categoria: "mvExp",
  },

  {
    id: "mvEx1",
    valor: 150.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvEx2",
    valor: 90.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvEx3",
    valor: 55.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvEx4",
    valor: 45.0,
    clicado: false,
    categoria: "mvExp",
  },
  {
    id: "mvCon1",
    valor: 150.0,
    clicado: false,
    categoria: "mvCon",
  },
  {
    id: "mvCon2",
    valor: 100.0,
    clicado: false,
    categoria: "mvCon",
  },
  {
    id: "mvCon3",
    valor: 50.0,
    clicado: false,
    categoria: "mvCon",
  },
  {
    id: "mvCon4",
    valor: 55.0,
    clicado: false,
    categoria: "mvCon",
  },
  {
    id: "mvCon5",
    valor: 75.0,
    clicado: false,
    categoria: "mvCon",
  },
  {
    id: "smartF1",
    valor: 130.9,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF2",
    valor: 100.9,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF3",
    valor: 55.0,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF4",
    valor: 35.0,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "fastSup",
    valor: 48.7,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "protegeWeb",
    valor: 43.37,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "exa1",
    valor: 21.63,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "exa2",
    valor: 14.0,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "exa3",
    valor: 11.81,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "medico",
    valor: 15.9,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "ipFixo",
    valor: 80.09,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "linkExt",
    valor: 10.83,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "VelExtra",
    valor: 10.0,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "helpTec",
    valor: 9.90,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF5",
    valor: 130.90,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF6",
    valor: 100.90,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF7",
    valor: 69.90,
    clicado: false,
    categoria: "sva",
  },
  {
    id: "smartF8",
    valor: 39.90,
    clicado: false,
    categoria: "sva",
  },
  
];

function somar(value) {
  contador = contador + value;
  const resultadoForamado = transformarEmBRL(contador);
  res.textContent = resultadoForamado;
}

function diminuir(value) {
  contador = contador - value;
  const resultadoFormatado = transformarEmBRL(contador);
  res.textContent = resultadoFormatado;
}

function resetar() {
  res.textContent = "R$: 00,00";
  resExtra.innerHTML = "";
  valorPagoInput.value = ''
  contador = 0;

  precosAlgar = precosAlgar.map((x) => {
    return {
      ...x,
      clicado: false,
    };
  });

  document.querySelectorAll('button').forEach(btn => {
    btn.classList.remove('ativo');
  });

  console.log(precosAlgar);
}

function transformarEmBRL(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function adicionar(id) {
  const seletor = precosAlgar.find((x) => x.id === id);

  const temBlExp = precosAlgar.some(
    (x) => x.categoria === "blExp" && x.clicado
  );
  const temBlCon = precosAlgar.some(
    (x) => x.categoria === "blCon" && x.clicado
  );

  // desabilitar seleção se não puder
  if (
    (seletor.categoria === "blExp" && temBlCon) ||
    (seletor.categoria === "blCon" && temBlExp) ||
    (seletor.categoria === "mvExp" && !temBlExp) ||
    (seletor.categoria === "mvCon" && !temBlCon)
  ) {
    return; // apenas sai da função sem fazer nada
  }

  const selecionado = precosAlgar.some(
    (x) => x.categoria === seletor.categoria && x.clicado
  );

  if (selecionado && seletor.categoria.startsWith("bl") && !seletor.clicado) {
    return; // impede múltiplas BL do mesmo tipo
  }

  if (!seletor.clicado) {
    contador += seletor.valor;
    precosAlgar = precosAlgar.map((x) =>
      x.id === id ? { ...x, clicado: true } : x
    );
    res.textContent = transformarEmBRL(contador);
  }
}

function calcularDiferenca() {
  const input = document.getElementById("valorPagoInput").value;
  if (!input || isNaN(input)) {
    alert("Digite um valor válido");
    return;
  }

  const valorPago = parseFloat(input);
  const diferenca = valorPago - contador;

  let texto = `
    Valor correto: ${transformarEmBRL(contador)} <br>
    Valor pago: ${transformarEmBRL(valorPago)} <br>
  `;

  if (diferenca > 0) {
    texto += `O cliente está pagando a mais: <b>${transformarEmBRL(diferenca)}</b>`;
  } else if (diferenca < 0) {
    texto += `O cliente está pagando a menos: <b>${transformarEmBRL(Math.abs(diferenca))}</b>`;
  } else {
    texto += `O valor está exato.`;
  }

  document.querySelector(".resExtra").innerHTML = texto;
}

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("noToggle")) { // evita mexer no botão "Calcular Diferença"
      btn.classList.toggle("ativo");
    }
  });
});
