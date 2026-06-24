# Busca de CEP com React Router DOM + ViaCEP

Projeto baseado no roteiro "React Router DOM + ViaCEP".

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/main.jsx` — ponto de entrada, envolve a app com BrowserRouter
- `src/App.jsx` — define as rotas (`/` e `/resultado`)
- `src/pages/Busca.jsx` — tela inicial com o formulário de busca
- `src/pages/Resultado.jsx` — tela que exibe o endereço encontrado
- `src/components/BuscaCep.jsx` — componente que consulta a API ViaCEP

## Como subir para o Git

```bash
git init
git add .
git commit -m "Projeto busca de CEP com React Router DOM"
git branch -M main
git remote add origin <URL_DO_SEU_REPOSITORIO>
git push -u origin main
```
