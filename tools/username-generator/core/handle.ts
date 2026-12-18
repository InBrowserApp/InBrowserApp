const starts =
  `misty neon quiet lunar brave coral swift velvet tiny amber mellow wild
solar mint blue silver happy cozy polar pixel golden sage sunny mossy
echo lucky fresh olive rusty violet cosmic copper airy vivid soft hazy
royal crisp snowy icy electric orbit gentle clever windy indie lucid bold
teal warm rose rainy calm glowy hidden dusky lazy fuzzy magic winter
lively north aqua cool bright rapid shadow silent honey urban pastel fair
leafy jade arcane lilac deep plum chill fizzy peach sky dusty even
red zen shy sly new big azure odd old sea lush pure low dry keen wavy`.split(
    /\s+/
  )

const ends = `otter comet fern raven fox tide panda owl finch drift turtle dune
lynx orbit maple wolf cloud bean ridge frog wave kite tiger bloom
berry pebble falcon coral melody moth cedar sparrow lotus acorn glow mango
puff cliff pine gecko petal ember lagoon squid reef deer moon gull sunrise
nova pixel echo rover pilot wisp sprite voxel spark glitch rune byte
quest dash scout hero lens prism shard bolt aura rocket breeze oasis
radio jazz piano tempo lyric drum story atlas trail cabin harbor island
toast lemon waffle ramen cocoa cherry mochi kiwi peach sprout olive latte
bunny shark fawn heron whale parrot robin trout husky koala seal crane
bat bee cat cub doe elk pup koi yak jay ant ram emu hen fig cod
ray sun gem oak elm ash dew fog sea bay sky ink ice tea jet key pen
arc lab bot dot ace art hue orb jam zen wax run pop zip`.split(/\s+/)

function shuffle(words: string[]) {
  const list = [...words]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j]!, list[i]!]
  }
  return list
}

export const preview = {
  first: starts,
  last: ends,
  digits: Array<string>(12).fill("00"),
}

export function draw() {
  return {
    first: shuffle(starts),
    last: shuffle(ends),
    digits: Array.from({ length: 12 }, () =>
      String(Math.floor(Math.random() * 100)).padStart(2, "0")
    ),
  }
}
export const initial = { keyword: "", limit: 15, separator: "", digits: false }

export function suggestions(
  { keyword, limit, separator, digits }: typeof initial,
  words: ReturnType<typeof draw>
) {
  const term = keyword.trim()
  const budget = limit - separator.length - (digits ? 2 : 0)
  const max = budget - 3
  if (term.length > 2 * max) return max
  if (
    term &&
    (!/^\p{L}[\p{L}\p{M}\p{Nd}]*$/u.test(term) ||
      /\p{Default_Ignorable_Code_Point}/u.test(term))
  )
    return "invalid"
  const length = Array.from(term).length
  if (length > max) return max
  const lower = term.toLowerCase()
  const names = new Set<string>()
  const used = new Set<string>()
  for (const last of words.last) {
    const room = budget - last.length
    if (room < (length || 3) || last === lower) continue
    const first =
      term ||
      words.first.find(
        (part) => part !== last && part.length <= room && !used.has(part)
      )
    if (!first) continue
    used.add(first)
    names.add(
      first + separator + last + (digits ? words.digits[names.size] : "")
    )
    if (names.size === 12) break
  }
  return [...names]
}
