# Monta Frase

Jogo de cartas para montar frases em inglês (Simple Present, Simple Past, Past Continuous, Present Perfect).

- `index.html`: o jogo, com as 122 frases de exemplo.
- `professor.html`: painel do professor, em `/professor`, protegido por senha.
- `conteudo.json`: a "Aula de hoje" e as frases criadas pelo professor.
- `middleware.js`: pede usuário e senha antes de abrir `/professor`.

## Senha do professor
No Vercel: **Settings → Environment Variables**, crie `PROFESSOR_USUARIO` e `PROFESSOR_SENHA` e faça um **Redeploy**. Sem essas variáveis, ninguém entra em `/professor`.

## Como atualizar o conteúdo
1. Abra `/professor` e entre com o usuário e a senha.
2. Ajuste a Aula de hoje e/ou adicione frases e clique em salvar.
3. Clique em **Copiar conteudo.json**.
4. No GitHub, abra `conteudo.json`, clique no lápis (Edit), apague tudo, cole e clique em **Commit changes**.
5. O Vercel publica a nova versão sozinho em cerca de 1 minuto.
