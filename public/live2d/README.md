# Live2D files in the hero

## `mao/`: example model

Live2D Inc.'s free sample model "Mao", copied unchanged from
[Live2D/CubismWebSamples](https://github.com/Live2D/CubismWebSamples) (`Samples/Resources/Mao`,
commit b1de66b, 2026-04-02). It stands in for Umi until her own commissioned model exists.

Terms: [Live2D Free Material License](https://www.live2d.com/eula/live2d-free-material-license-agreement_en.html)
and the [sample data terms](https://www.live2d.com/en/learn/sample/model-terms/). Individuals and
small businesses (yearly sales under 10 million yen) may use it commercially. The page must:

- say it is an example model, not Umi and not an official Live2D product (hero note);
- show "This content uses sample data owned and copyrighted by Live2D Inc." (footer);
- not change the character's design or body proportions.

Open question for Gabox: the licence is unclear about serving the model files from a website.
Ask Live2D support to confirm, or swap to Umi's own model.

## `live2dcubismcore.min.js`: Cubism Core 5.1.0

Live2D's runtime, the file's own header says it is "Redistributable Code" under the
[Live2D Proprietary Software License](https://www.live2d.com/eula/live2d-proprietary-software-license-agreement_en.html).
Unchanged, SHA-256 `25ae938cb4fe282ce189b357bcc97e603d1e1f7ec78bf04150d401c23cdc792f`.
To update it, download the Cubism SDK for Web from live2d.com and copy `Core/live2dcubismcore.min.js`.
