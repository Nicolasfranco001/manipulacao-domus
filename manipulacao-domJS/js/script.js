/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • 02/12/2026
   LABORATÓRIO PRÁTICO: INTRODUÇÃO AO DOM EM 4 BLOCOS
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: EXPLORANDO O DOM E SELEÇÃO ÚNICA (querySelector)
   ==========================================================================
   Atividade 1.1: Inspeção do Título Principal
   - Capture a tag <h1> principal da página em uma constante.
   - Exiba essa constante no Console (F12).

   Atividade 1.2: Captura do Card de Perfil
   - Capture os elementos #usuario-nome, #usuario-cargo e #usuario-status em
     constantes distintas.
   - Imprima os três elementos no Console para confirmar que nenhum retornou null.
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:

   const tituloPrincipal = document.queryselector('h1');
   console.log(tituloPrincipal);

   const usuarioIcone = document.queryselector('#usuario-nome');
   const usuarioCargo = document.queryselector('#usuario-cargo');
   const usuarioStatus = document.querySelector('#usario-status');
   
   console.log(usuarioIcone);
   console.log(usuarioCargo);
   console.log(usuarioStatus);


/* ==========================================================================
   BLOCO 2: LEITURA E ALTERAÇÃO DE TEXTOS (textContent)
   ==========================================================================
   Atividade 2.1: Personalização do Nome
   - Altere o texto em tela de #usuario-nome para o seu nome completo.

   Atividade 2.2: Cargo Profissional
   - Altere o texto de #usuario-cargo para "Desenvolvedor Front-End Júnior".

   Atividade 2.3: Status Ativo
   - Altere o texto de #usuario-status para "Disponível para Projetos".
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:

   textcontent = document.queryselector('Nicolas Franco');
   textcontent = document.querySelector('Desenvolvedor Front-end Júnior');
   textcontent = document.querySelector('Disponivel para projeto');



/* ==========================================================================
   BLOCO 3: SELEÇÃO MÚLTIPLA (querySelectorAll) & ALERTAS (innerHTML)
   ==========================================================================
   Atividade 3.1: Contagem da Sprint
   - Capture todos os itens da lista com a classe .tarefa-item.
   - Exiba no Console a quantidade total de tarefas encontradas.

   Atividade 3.2: Numeração Automática
   - Percorra a coleção de tarefas e adicione o número de ordem antes do texto
     original de cada item (ex: "1. Finalizar estrutura semântica").

   Atividade 3.3: Alerta Estruturado e Experimento de Segurança
   - Capture o painel vazio #painel-notificacao.
   - Primeiro teste atribuir "<strong>URGENTE:</strong> Manutenção hoje às 22h."
     como texto puro e observe a tela.
   - Em seguida, injete o mesmo conteúdo interpretando a tag HTML para destacar
     a palavra URGENTE em negrito real.
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo:

   textcontent = document.querySelector('.tarefa-item');
   console.log('textcontent.lenght');

   textcontent.forEach((item, index) => {
      item.textcontent ='${index + 1}. ${item.textcontent}'; 
   });

   const painelNotificacao = document.queryselector('#painel-notificacao');
   painelNotificacao.textcontent = "<strong>URGENTE:</strong> Manutenção hoje ás 22h";
   painelNotificacao.textHTML = "<stromg>URGENTE:</stromg> Manutenção hoje ás 22h"



/* ==========================================================================
   BLOCO 4: MANIPULAÇÃO DE ATRIBUTOS (getAttribute & setAttribute)
   ==========================================================================
   Atividade 4.1: Auditoria de Imagem
   - Capture a imagem #avatar-usuario.
   - Leia e exiba no Console o endereço atual do atributo src.

   Atividade 4.2: Troca de Avatar e Acessibilidade
   - Atualize o atributo src da imagem para uma nova URL de foto de perfil.
   - Atualize o atributo alt com uma descrição acessível contendo seu nome.

   Atividade 4.3: Portfólio em Nova Aba
   - Capture o botão de link #link-portfolio.
   - Atualize o atributo href para "https://github.com".
   - Adicione o atributo target="_blank" para abrir em nova aba ao clicar.
   ========================================================================== */

// Escreva o código do Bloco 4 abaixo:

   const avatarUsuario = document.querySelector('#avatar-usuario');
   const srcAtual = avatarUsuario.getAttribute('src');
   console.log(srcAtual);

   avatarUsuario.setAttribute('src', 'https://example.com/nova-foto.jpg');
   avatarUsuario.setAttribute('alt', 'Foto de perfil de Nicolas Franco');

   const linkPortofolio = document.querySelector('#link-portofolio');
   linkPortofolio.setAttribute('href', 'https://github.com');
   linkPortofolio.setAttribute('target', '_blank')