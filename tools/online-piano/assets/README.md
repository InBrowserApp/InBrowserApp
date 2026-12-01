# Keyboard sounds

Grand piano and electric piano use notes sampled from GeneralUser GS 2.0.3 by S. Christian Collins. Source and license are in [the existing SoundFont directory](../../../packages/lib/midi-audio/assets/README.md).

Run `pnpm --filter @tool/online-piano generate:samples` with FFmpeg after installing the workspace. Each file has 14 consecutive three-second samples. The first is MIDI note 24, and each successive sample is six semitones higher.
