# Funções em Ação · Matemática 9.º ano

Plataforma web para aprender funções de forma autónoma: gráficos interativos, exemplos do dia a dia,
exercícios com feedback e teste final. HTML, CSS e JavaScript puros, sem dependências nem recolha de dados.

## Publicar no GitHub Pages

1. Em https://github.com/new cria um repositório **público** chamado `funcoes-9ano`.
2. Na página do repositório, escolhe **uploading an existing file** (ou **Add file → Upload files**).
3. Descomprime o zip e arrasta para a página **o conteúdo** da pasta: `index.html`, `README.md` e as pastas `css` e `js`. Depois faz **Commit changes**.
4. **Settings → Pages → Build and deployment**: *Source* = *Deploy from a branch*; *Branch* = `main`, pasta `/ (root)`; **Save**.
5. Aguarda uns minutos. O endereço aparece nessa página:
   - site: `https://<utilizador>.github.io/funcoes-9ano/`
   - repositório: `https://github.com/<utilizador>/funcoes-9ano`

## Estrutura

    index.html          página única
    css/estilos.css     aspeto (claro e escuro, telemóvel a computador)
    js/graficos.js      escrita matemática e gráficos em SVG
    js/exercicios.js    perguntas dos módulos e teste final (fácil de editar)
    js/modulos.js       conteúdos, sliders e exemplos reais
    js/app.js           navegação, progresso e correção

## Alinhamento curricular

Referência: [Aprendizagens Essenciais de Matemática, 9.º ano (DGE)](https://www.dge.mec.pt/sites/default/files/9_matematica.pdf), março de 2026.

- **9.º ano:** proporcionalidade inversa (módulo 6) e funções quadráticas f(x) = ax² (módulo 7).
- **Revisão de anos anteriores:** noção de função e representações, proporcionalidade direta e função afim (módulos 1 a 5).
- A forma geral ax² + bx + c não está incluída, por pertencer a um ano posterior.

Os preços e temperaturas dos exemplos são fictícios. Projeto independente, sem ligação oficial à DGE.
