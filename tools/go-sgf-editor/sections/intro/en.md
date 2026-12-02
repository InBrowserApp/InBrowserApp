## Open and replay a Go game from an SGF file

Open a `.sgf` file or paste one Go game and select **Load SGF**. Use the navigation buttons to move through the record. When a position has more than one continuation, select a variation to follow it. Setup stones, handicap stones, passes, and comments from the file are kept with the game.

## Record moves, variations, and comments

Choose a 9×9, 13×13, or 19×19 board for a new record. Select an intersection to play the next color, or choose **Pass** to skip a turn. You can return to an earlier position and play a different move to create a new variation. Use **Position comment** to explain a move or add a note for a lesson. Choose **Download SGF** to save the entire tree, or copy the SGF into a Go viewer or analysis tool.

## What is Smart Game Format?

SGF is a text format for board-game records. A Go record stores moves, setup positions, comments, and alternative lines in a tree. For example, this 9×9 record shows Black at the center and White choosing between two continuations:

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

The editor processes files in your browser. It supports one Go game at a time on a square board of up to 25 lines.
