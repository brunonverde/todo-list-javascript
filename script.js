var tarefas = JSON.parse(localStorage.getItem("tarefas")) || [] // le oq ta salvo e se não  
                                                                // tiver nada, começa com array vazio
var tarefa = document.querySelector("#tarefa")
var add = document.querySelector("#adicionar")
var lista = document.querySelector("#lista")



add.addEventListener("click", function(){
  var texto = tarefa.value

  if(texto.trim() === ""){      //trim remove espaços
    alert("Digite uma tarefa!")
    return
  }

  tarefas.push(texto)
  localStorage.setItem("tarefas", JSON.stringify(tarefas))

  criarItem(texto)
  tarefa.value = ""
})

function criarItem(texto){
    var item = document.createElement("li")
    item.textContent = texto

    var btnDeletar = document.createElement("button")
    btnDeletar.textContent = "X"

    btnDeletar.addEventListener("click", function(){
        lista.removeChild(item)

        tarefas = tarefas.filter(function(t){return t !== texto})
        localStorage.setItem("tarefas", JSON.stringify(tarefas))
    })

    item.appendChild(btnDeletar)
    lista.appendChild(item)
}

tarefas.forEach(function(texto){
    criarItem(texto)
})

tarefa.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    add.click()
  }
})

