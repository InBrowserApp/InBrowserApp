import type { Flashcard, Paper } from "./core/cards"

export function CardSheet({
  cards,
  paper,
  showRomaji,
}: {
  cards: Flashcard[]
  paper: Paper
  showRomaji: boolean
}) {
  return (
    <div className="kana-sheet" data-paper={paper} dir="ltr">
      <ul className="kana-card-grid" role="list">
        {cards.map(({ kana, romaji }) => (
          <li className="kana-card" key={kana}>
            <span lang="ja" className="kana-card-character">
              {kana}
            </span>
            {showRomaji && (
              <span lang="ja-Latn" className="kana-card-romaji">
                {romaji}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
