const entradaTarefa = document.getElementById("entrada");
          const botaoAdicionar = document.getElementById("botaoAddTarefa");
          const listaTarefa = document.getElementById("lista");
          const botaoExcluirTarefasConcluidas = document.getElementById(
            "botaoExcluirTarefasConcluidas"
          );
          const botaoMarcarTodasConcluidas = document.getElementById(
            "botaoMarcarTodasConcluidas"
          );
          const botaoFiltroTodos = document.getElementById("botaoFiltroTodos");
          let filtroAtual = "todos";
          const botaoFiltroPendentes = document.getElementById(
            "botaoFiltroPendentes"
          );
          const botaoFiltroConcluidas = document.getElementById(
            "botaoFiltroConcluidas"
          );

          const cardConfirmacoaExlusao = document.getElementById(
            "cardConfirmacoaExlusao"
          );
          const botaoCancelarExclusao = document.getElementById(
            "botaoCancelarExclusao"
          );
          const botaoConfirmarExclusao = document.getElementById(
            "botaoConfirmarExclusao"
          );

          const API_URL = "http://localhost:8080/api/tarefas";

          async function AdicionarTarefa() {
            const texto = entradaTarefa.value.trim();
            if (texto === "") return;

            const prioridade = document.getElementById(
              "seletorDePrioridade"
            ).value;

            const novaTarefa = {
              descricao: texto,
              concluida: false,
              prioridade: prioridade,
            };

            try {
              const resposta = await fetch(API_URL, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(novaTarefa),
              });

              if (!resposta.ok)
                throw new Error(`Erro ao adicionar tarefa: ${resposta.status}`);

              const tarefaSalva = await resposta.json();

              entradaTarefa.value = "";
              entradaTarefa.focus();
              await buscarTarefas();
            } catch (erro) {
              console.error("Erro ao adicionar tarefa na API:", erro);
              alert("Falha ao salvar a nova tarefa.");
            }
          }

          async function buscarTarefas() {
            try {
              const resposta = await fetch(API_URL);

              if (!resposta.ok) {
                throw new Error(`Erro HTTP: ${resposta.status}`);
              }

              const tarefas = await resposta.json();

              listaTarefa.innerHTML = "";
              tarefas.forEach((tarefa) => {
                criarTarefa(
                  tarefa.descricao,
                  tarefa.concluida,
                  tarefa.prioridade,
                  tarefa.dataCriacao,
                  tarefa.id
                );
              });

              atualizarContador();
            } catch (erro) {
              console.error("Erro ao carregar tarefas da API:", erro);
              alert(
                "Não foi possível carregar as tarefas, verifique se o Back-end está rodando."
              );
            }
          }

          async function atualizarTarefa(id, tarefaParaAtualizar) {
            try {
              const resposta = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(tarefaParaAtualizar),
              });

              if (!resposta.ok) {
                throw new Error(`Erro ao atualizar tarefa: ${resposta.status}`);
              }

              return await resposta.json();
            } catch (erro) {
              console.error("Erro ao atualizar tarefa na API:", erro);
              alert("Falha ao salvar a atualização no servidor.");
            }
          }

          async function excluirTarefa(id) {
            try {
              const resposta = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
              });

              if (!resposta.ok) {
                throw new Error(`Erro ao excluir tarefa: ${resposta.status}`);
              }
              await buscarTarefas();
            } catch (erro) {
              console.error("Erro ao excluir tarefa na API:", erro);
              alert("Falha ao excluir a tarefa no servidor.");
            }
          }

          async function excluirTarefasConcluidas() {
            try {
              const resposta = await fetch(`${API_URL}/concluidas`, {
                method: "DELETE",
              });

              if (!resposta.ok) {
                throw new Error(
                  `Erro ao excluir concluidas: ${resposta.status}`
                );
              }
              await buscarTarefas();
            } catch (erro) {
              console.error("Erro ao excluir concluidas na API:", erro);
              alert("Falha ao excluir as tarefas concluidas no servidor.");
            }
          }

          async function marcarTodasComoConcluida() {
            try {
              const resposta = await fetch(
                `${API_URL}/marcar-todas-concluidas`,
                {
                  method: "PUT",
                }
              );

              if (!resposta.ok) {
                throw new Error(
                  `Erro ao excluir marcar todas como concluida: ${resposta.status}`
                );
              }
              await buscarTarefas();
            } catch (erro) {
              console.error("Erro ao marcar todas concluida na API:", erro);
              alert("Falha ao marcar todas as tarefas concluida no servidor.");
            }
          }

          function formartarDataHora(dataString) {
            const data = new Date(dataString);

            if (isNaN(data)) {
              return "Data invalida";
            }
            const dataFormatada = data.toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            });

            const horaFormatada = data.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            });
            return `Criada ${dataFormatada}, ${horaFormatada} |`;
          }

          //--------------------------------------------------------------------------------------------------------
          function criarTarefa(
            texto,
            concluida = false,
            prioridade,
            dataCriacaoOriginal,
            id
          ) {
            const itemTarefa = document.createElement("li");

            if (id) {
              itemTarefa.setAttribute("data-id", id);
            }

            const datahoraOriginal = dataCriacaoOriginal || Date.now();
            const dataCriacao = new Date(Number(datahoraOriginal));
            itemTarefa.setAttribute("data-criacao", datahoraOriginal);
            itemTarefa.classList.add("itemTarefa");

            itemTarefa.setAttribute("data-prioridade", prioridade);
            itemTarefa.classList.add("itemTarefa");

            const caixaSelecao = document.createElement("input");
            caixaSelecao.type = "checkbox";

            const textoSpan = document.createElement("span");
            textoSpan.className = "tarefaTexto";
            textoSpan.textContent = texto;

            const dataSpan = document.createElement("span");
            dataSpan.className = "dataCriacao";
            dataSpan.textContent = formartarDataHora(dataCriacaoOriginal);

            const prioridadeSpan = document.createElement("span");
            prioridadeSpan.className = "prioridadeTexto";
            prioridadeSpan.classList.add(`prioridade${prioridade}`);
            prioridadeSpan.textContent = `${prioridade}`;

            const caracteristicasTarefa = document.createElement("div");
            caracteristicasTarefa.className = "caracteristicasTarefa";
            caracteristicasTarefa.appendChild(dataSpan);
            caracteristicasTarefa.appendChild(prioridadeSpan);

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.className = "botaoExcluir";

            if (concluida) {
              itemTarefa.classList.add("concluida");
              caixaSelecao.checked = true;
            }

            caixaSelecao.addEventListener("change", async function () {
              const idTarefa = itemTarefa.getAttribute("data-id");
              const tarefaAtualizada = {
                descricao: textoSpan.textContent,
                concluida: caixaSelecao.checked,
                prioridade: itemTarefa.getAttribute("data-prioridade"),
              };

              const tarefaSalva = await atualizarTarefa(
                idTarefa,
                tarefaAtualizada
              );
              if (tarefaSalva) {
                if (tarefaSalva.concluida) {
                  itemTarefa.classList.add("concluida");
                } else {
                  itemTarefa.classList.remove("concluida");
                }
              }
              atualizarContador();
              atualizarFiltros(filtroAtual);
            });

            botaoExcluir.addEventListener("click", async function () {
              const idTarefa = itemTarefa.getAttribute("data-id");

              if (idTarefa) {
                await excluirTarefa(idTarefa);
              } else itemTarefa, remove();
              atualizarContador();
              atualizarFiltros(filtroAtual);
            });

            const containerTarefa = document.createElement("div");
            containerTarefa.appendChild(textoSpan);
            containerTarefa.appendChild(caracteristicasTarefa);

            itemTarefa.appendChild(caixaSelecao);
            itemTarefa.appendChild(containerTarefa);
            itemTarefa.appendChild(botaoExcluir);

            textoSpan.addEventListener("dblclick", () =>
              edicaoTarefa(
                itemTarefa,
                containerTarefa,
                textoSpan,
                prioridadeSpan
              )
            );
            inserirTarefaOrdenada(itemTarefa);
            atualizarContador();
          } //--------------------------------------------------------------------------------------------------------

          function edicaoTarefa(
            itemTarefa,
            containerTextoPrioridade,
            textoSpan,
            prioridadeSpan
          ) {
            const textoAntigo = textoSpan.textContent;
            const prioridadeAntiga = itemTarefa.getAttribute("data-prioridade");

            if (itemTarefa.querySelector(".containerEdicao")) {
              return;
            }

            const containerEdicao = document.createElement("div");
            containerEdicao.className = "containerEdicao";

            const inputTexto = document.createElement("input");
            inputTexto.type = "text";
            inputTexto.value = textoAntigo;
            inputTexto.className = "editarTarefa";
            containerEdicao.appendChild(inputTexto);

            const seletorDePrioridade = document
              .getElementById("seletorDePrioridade")
              .cloneNode(true);
            seletorDePrioridade.value = prioridadeAntiga;
            seletorDePrioridade.style.marginLeft = "10px";
            containerEdicao.appendChild(seletorDePrioridade);

            itemTarefa.replaceChild(containerEdicao, containerTextoPrioridade);

            inputTexto.focus();

            const salvarEdicao = async () => {
              const textoNovo = inputTexto.value.trim();
              const prioridadeNova = seletorDePrioridade.value;
              const idTarefa = itemTarefa.getAttribute("data-id");

              if (textoNovo && idTarefa) {
                const tarefaParaAtualizar = {
                  descricao: textoNovo,
                  concluida: itemTarefa.classList.contains("concluida"),
                  prioridade: prioridadeNova
                };

                const tarefaSalva = await atualizarTarefa(
                  idTarefa,
                  tarefaParaAtualizar
                );

                if (tarefaSalva) {
                  textoSpan.textContent = textoNovo;
                  itemTarefa.setAttribute("data-prioridade", prioridadeNova);

                  prioridadeSpan.classList.remove(
                    "prioridadeNormal",
                    "prioridadeImportante",
                    "prioridadePrioridade"
                  );
                  prioridadeSpan.classList.add(`prioridade${prioridadeNova}`);
                  prioridadeSpan.textContent = `${prioridadeNova}`;

                  textoSpan.addEventListener("dblclick", () =>
                    edicaoTarefa(
                      itemTarefa,
                      containerTextoPrioridade,
                      textoSpan,
                      prioridadeSpan
                    )
                  );

                  itemTarefa.replaceChild(
                    containerTextoPrioridade,
                    containerEdicao
                  );

                  listaTarefa.removeChild(itemTarefa);
                  inserirTarefaOrdenada(itemTarefa);
                  atualizarContador();
                  atualizarFiltros(filtroAtual);
                } else
                  itemTarefa.replaceChild(
                    containerTextoPrioridade,
                    containerEdicao
                  );
              } else
                itemTarefa.replaceChild(
                  containerTextoPrioridade,
                  containerEdicao
                );
            };
            inputTexto.addEventListener("keydown", function (evento) {
              if (evento.key === "Enter") {
                salvarEdicao();
              }
            });

            inputTexto.addEventListener("focusout", function (evento) {
              if (!containerEdicao.contains(evento.relatedTarget)) {
                salvarEdicao();
              }
            });
            seletorDePrioridade.addEventListener("focusout", function (evento) {
              if (!containerEdicao.contains(evento.relatedTarget)) {
                salvarEdicao();
              }
            });
          }

          botaoExcluirTarefasConcluidas.addEventListener("click", function () {
            cardConfirmacoaExlusao.style.display = "flex";
          });

          botaoConfirmarExclusao.addEventListener("click", async function () {
            cardConfirmacoaExlusao.style.display = "none";
            await excluirTarefasConcluidas();
            atualizarContador();
            atualizarFiltros(filtroAtual);
          });

          botaoCancelarExclusao.addEventListener("click", function () {
            cardConfirmacoaExlusao.style.display = "none";
          });

          botaoMarcarTodasConcluidas.addEventListener(
            "click",
            async function () {
              await marcarTodasComoConcluida();
              atualizarContador();
              atualizarFiltros(filtroAtual);
            }
          );

          function atualizarContador() {
            const total = listaTarefa.querySelectorAll("li").length;
            const concluidas =
              listaTarefa.querySelectorAll("li.concluida").length;
            const pendentes = total - concluidas;

            document.getElementById(
              "contadorTarefas"
            ).textContent = `Total: ${total} | Pendentes: ${pendentes} | Concluídas: ${concluidas}`;
          }

          function atualizarFiltros(filtro) {
            filtroAtual = filtro;
            const itens = listaTarefa.querySelectorAll("li");
            itens.forEach((item) => {
              const estaConcluida = item.classList.contains("concluida");
              if (filtro === "todos") {
                item.style.display = "";
              } else if (filtro === "pendentes") {
                item.style.display = estaConcluida ? "none" : "";
              } else if (filtro === "concluidas") {
                item.style.display = estaConcluida ? "" : "none";
              }
            });
          }
          botaoFiltroConcluidas.addEventListener("click", function () {
            atualizarFiltros("concluidas");
            document.querySelector(".active")?.classList.remove("active");
            this.classList.add("active");
          });
          botaoFiltroTodos.addEventListener("click", function () {
            atualizarFiltros("todos");
            document.querySelector(".active")?.classList.remove("active");
            this.classList.add("active");
          });
          botaoFiltroPendentes.addEventListener("click", function () {
            atualizarFiltros("pendentes");
            document.querySelector(".active")?.classList.remove("active");
            this.classList.add("active");
          });

          function inserirTarefaOrdenada(novatarefa) {
            const todasTarefas = Array.from(listaTarefa.children);
            let inserida = false;

            const ordem = { Prioridade: 3, Importante: 2, Normal: 1 };
            const prioridadeNova = novatarefa.getAttribute("data-prioridade");

            for (let tarefasExistentes of todasTarefas) {
              const prioridadeExistente =
                tarefasExistentes.getAttribute("data-prioridade");
              if (ordem[prioridadeNova] > ordem[prioridadeExistente]) {
                listaTarefa.insertBefore(novatarefa, tarefasExistentes);
                inserida = true;
                break;
              }
            }
            if (!inserida) {
              listaTarefa.appendChild(novatarefa);
            }
          }

          botaoAdicionar.addEventListener("click", AdicionarTarefa);
          entradaTarefa.addEventListener("keydown", function (evento) {
            if (evento.key === "Enter") {
              AdicionarTarefa();
            }
          });
          buscarTarefas();
          entradaTarefa.focus();