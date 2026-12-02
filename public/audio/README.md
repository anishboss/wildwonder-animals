# 🔊 Real Animal Audio Clips

Drop `.mp3` audio clips into this folder (`public/audio/`) using each animal's `id` from `src/data/animals.ts`:

- `lion.mp3`, `elephant.mp3`, `giraffe.mp3`, `cheetah.mp3`, `zebra.mp3`
- `whale.mp3`, `dolphin.mp3`, `otter.mp3`, `octopus.mp3`, `turtle.mp3`
- `panda.mp3`, `toucan.mp3`, `frog.mp3`, `sloth.mp3`, `monkey.mp3`
- `penguin.mp3`, `polarbear.mp3`, `fox.mp3`, `seal.mp3`, `narwhal.mp3`
- `cow.mp3`, `pig.mp3`, `duck.mp3`, `horse.mp3`
- `trex.mp3`, `bronto.mp3`, `mammoth.mp3`, `croc.mp3`

### Automatic Fallback
If a clip is missing or fails to load offline, `src/lib/soundEngine.ts` automatically falls back to the built-in Web Audio API sound synthesizer so every animal always makes a sound.
