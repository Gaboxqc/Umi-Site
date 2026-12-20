# Umi's demo replies

Her real voice (Qwen3-TTS with her reference clips), made on Gabox's PC with
`tools\stage_b\speak_transcript.py --reply '<line>'` from the Umi repo, one per demo line
(`src/i18n/*.ts`, `demo[i].umi`). Converted here to mono 24 kHz MP3 at 64 kbps, loudness-matched:

```powershell
ffmpeg -i en_0.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 24000 -ac 1 -b:a 64k en_0.mp3
```

`<lang>_<line>.mp3`. Lines 2 and 3 have the same text in both languages, so there are no
`es_2` / `es_3` clips (`src/lib/voice.ts`). Change a demo line, record its clip again.
