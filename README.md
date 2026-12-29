# Arcade Neon

Sete jogos clássicos de arcade refeitos em JavaScript e Canvas, com visual neon. Rodam direto no navegador, no computador ou no celular.

**[Jogar agora](https://viniciususbead.github.io/arcade-neon/)**

![Menu com os sete jogos](img/menu.png)

## Jogos

| Jogo | O que tem | Controles |
|---|---|---|
| [Neon Assault](jogos/neon-assault.html) | 2 setores, 4 armas, mira em 8 direções | Setas/WASD, `Z` pula, `X` atira |
| [Tank 1990](jogos/tank-1990.html) | 5 fases e power-ups | Setas/WASD, `Espaço` atira |
| [Bomberman](jogos/bomberman.html) | 10 fases e power-ups | Setas/WASD, `Espaço` solta a bomba |
| [Pac-Man](jogos/pac-man.html) | Labirinto, fantasmas e gestos no celular | Setas/WASD |
| [Tetris](jogos/tetris.html) | Guardar peça, prévia da queda e queda rápida | Setas/WASD, `Espaço` derruba, `C` guarda |
| [Space Invaders](jogos/space-invaders.html) | Ondas de invasores e escudos destrutíveis | Setas ou A/D, `Espaço` atira |
| [Snake](jogos/snake.html) | Níveis e gestos no celular | Setas/WASD, `Espaço` pausa |

Nos outros jogos, `P` pausa. No celular, os botões aparecem na tela.

## Como rodar

Baixe o projeto e abra o `index.html` no navegador. Não há nada para instalar, mas é preciso internet para carregar as fontes e o Tailwind CSS.

## Tecnologias

- JavaScript puro, sem framework
- Canvas para desenhar os jogos
- Web Audio API para gerar os sons
- `localStorage` para guardar os recordes
- Tailwind CSS, Font Awesome e Google Fonts, via CDN

## Estrutura

```
index.html   menu
css/ e js/   estilo e script do menu
jogos/       um arquivo HTML por jogo
img/         capas dos jogos
```

## Sobre

Projeto de estudo de [Vinicius Arruda](https://github.com/viniciususbead). Os nomes dos jogos originais pertencem aos seus donos; este projeto não tem vínculo com eles.

Licença [MIT](LICENSE).
