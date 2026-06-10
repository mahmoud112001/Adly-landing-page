# assets/

## Required GIF Files

Place the following GIF files here. Each corresponds to a juice ID in data.js:

| Filename         | Juice ID       | Description                         |
|------------------|----------------|-------------------------------------|
| orange.gif       | orange         | Animated orange being squeezed      |
| mango.gif        | mango          | Mango slices dropping into blender  |
| strawberry.gif   | strawberry     | Fresh strawberries swirling         |
| avocado.gif      | avocado        | Avocado halved, creamy pour         |
| sugarcane.gif    | sugarcane      | Sugarcane being pressed             |
| lemon-mint.gif   | lemon-mint     | Lemon + mint splash                 |
| cocktail.gif     | cocktail       | Colorful fruit mix swirling         |
| banana.gif       | banana         | Banana blending with milk           |
| peach.gif        | peach          | Peach pouring into glass            |
| apple-carrot.gif | apple-carrot   | Apple + carrot juice flowing        |

## Usage in data.js

Update the `gif_placeholder` field in each juice object from emoji to:
`gif_placeholder: "assets/orange.gif"` (etc.)

Then update the modal and card templates to render `<img>` instead of text emoji.

## Recommended Sources
- Create custom branded GIFs in Adobe After Effects or Rive
- Fallback: use Lottie animations (add lottie-player via CDN)
- Current fallback: emoji characters (already working)
