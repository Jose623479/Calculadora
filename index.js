function matematicas(operador) {
  var a = parseInt(document.getElementById('A').value)
  var b = parseInt(document.getElementById('B').value)

  if (operador === "+") {
    cambiarTexto(a + b)
    return;
  }

  if (operador === '-') {
    cambiarTexto(a-b)
    return
  }

  if (operador === 'x') {
    cambiarTexto(a*b)
    return
  }

  if (operador === '/') {
    cambiarTexto(a/b)
    return
  }

  alert("El operardor que vas a usar es ...")
  alert(operador)
}

function cambiarTexto(texto) {
  var resultado = (document.getElementById('resultado'))
  resultado.innerText = "El resultado es: " + texto
}