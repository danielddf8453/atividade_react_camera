# Diário de Fotos

Aplicativo mobile feito em React Native (Expo Snack) para a disciplina de Desenvolvimento Mobile.

## Descrição

O aplicativo abre a câmera do dispositivo, permite tirar fotos e guardá-las em um diário. As fotos tiradas ficam em uma galeria, onde podem ser visualizadas com data e hora e também excluídas.

## Tecnologia escolhida

**Câmera** com `expo-camera`.

## Telas

1. **Diário de Fotos**: mostra a câmera, com botões para virar a câmera (traseira/frontal), tirar a foto e abrir a galeria.
2. **Minha galeria**: lista as fotos salvas, com data e hora, e permite excluir.

## Navegação

A navegação entre as telas é feita com estado do React (`useState`): o app guarda qual tela está ativa e alterna entre a câmera e a galeria por meio de botões ("Galeria" e "Voltar").

## Permissões

O app solicita permissão de câmera ao usuário. Se a permissão for negada, é exibida uma mensagem na tela explicando o que fazer, sem gerar erro.

## Observações

- As fotos ficam guardadas apenas na memória do app durante o uso e são perdidas ao fechá-lo.
- Para testar a câmera no celular, use o aplicativo **Expo Go**.

## Como executar

1. Acesse o link do Snack abaixo.
2. Para testar no celular, instale o app **Expo Go** e leia o QR Code.

**Link do Snack: https://snack.expo.dev/@danielddf/camera---daniel-dantas-de-farias

## Daniel Dantas de Farias - 4o Período - Sistemas da informação
