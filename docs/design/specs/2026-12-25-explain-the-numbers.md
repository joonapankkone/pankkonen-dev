# Explain the numbers

Two figures on the site showed data without saying what it meant. The [hero model](2026-12-25-hero-model.md) never said why it was there, and the used car chart highlighted the wrong bars.

## The hero model explains itself on request

"What is this?" in the model's header opens a box with a colour key, what the network does, and a link to the thesis, whose LSTM models learn the same way.

| Option | Verdict |
|--------|---------|
| Box that is always visible | Made the photo smaller, and ran below the fold on short laptop screens |
| **Box that opens on request** | Chosen. The hero stays as calm as before |
| A line that narrates the training, plus the box | One more moving thing next to the tagline and the graph |

On wide screens the box hangs below the frame, outside the layout, and the hero gets a margin for it. The photo and the graph do not move. On small screens it is part of the page flow.

## The used car chart highlights where the model works

The accent colour was on the two price segments with the largest errors. It is now on $10,000–$50,000, the range where the [project](https://github.com/joonapankkone/used-car-prediction) found the model to work well.

| Option | Verdict |
|--------|---------|
| **Same bars, best range highlighted** | Chosen. The larger errors above $50,000 stay visible |
| Share of estimates within $2,500, $5,000 and $10,000 | Easy to read, but does not show where the model works |
| Error drawn to scale against the price | Takes the most effort to read |

Cars under $10,000 have the smallest error in dollars but are not highlighted, because the error is large compared with the price.
