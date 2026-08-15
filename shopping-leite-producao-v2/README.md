# Shopping Leite & Produção V2

Versão atualizada do classificado rural.

## Novidades desta versão
- Página própria para cada animal (`animal.html?id=...`)
- Galeria com várias fotos e navegação
- Botão de proposta por animal
- Filtros por raça, categoria, vendedor/produtor, cidade, faixa de preço e status
- Ordenação por destaque, preço e data
- Página `anunciar.html` para o produtor enviar os dados pelo WhatsApp
- Painel `admin.html` com vendedor, cidade, UF, fotos, vídeo, destaque e status
- Layout responsivo para celular e computador

## Teste local
Abra `index.html`. O modo demonstração usa o armazenamento do navegador.
Abra `admin.html` para cadastrar e editar animais.

## Para deixar definitivo
1. Crie um projeto no Supabase.
2. Abra `supabase/schema.sql`, troque `SEU_EMAIL_AQUI` pelo seu e-mail e execute no SQL Editor.
3. Em Authentication > Users, crie o mesmo e-mail e uma senha.
4. Copie a URL e a chave pública/anon do projeto para `js/config.js`.
5. Publique a pasta inteira no Netlify.

## Netlify
Faça um NOVO deploy manual arrastando a pasta `shopping-leite-producao-v2` inteira.
O arquivo principal é `index.html`.

Painel: `/admin.html`
Página para anunciar: `/anunciar.html`
Página de cada animal: `/animal.html?id=ID`

## WhatsApp
Altere o número em `js/config.js` se necessário.
