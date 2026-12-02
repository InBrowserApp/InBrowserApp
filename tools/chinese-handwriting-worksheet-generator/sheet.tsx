import { boxesPerRow, type Paper, type PracticeRow } from "./core/worksheet"

export function HandwritingSheet({
  rows,
  paper,
  showPinyin,
  tracing,
  title,
  characterLang,
}: {
  rows: PracticeRow[]
  paper: Paper
  showPinyin: boolean
  tracing: number
  title: string
  characterLang: string
}) {
  return (
    <div className="hanzi-paper" data-paper={paper} dir="ltr">
      <div className="hanzi-paper-content">
        <p dir="auto" className="hanzi-paper-title">
          {title}
        </p>
        <div className="hanzi-practice-rows">
          {rows.map(({ character, reading }, index) => (
            <div className="hanzi-practice-row" key={index}>
              {showPinyin && (
                <p className="hanzi-reading" lang="zh-Latn" dir="ltr">
                  {reading}
                </p>
              )}
              <div className="hanzi-boxes" lang={characterLang}>
                {Array.from({ length: boxesPerRow }, (_, index) => (
                  <div
                    key={index}
                    className="hanzi-box"
                    data-cell={
                      index === 0
                        ? "model"
                        : index <= tracing
                          ? "trace"
                          : "blank"
                    }
                    aria-hidden={index > 0 || undefined}
                  >
                    {index <= tracing && <span>{character}</span>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
