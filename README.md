# Grandlove Assembly website

Five plain web pages. No build step. Double-click `index.html` to preview.

## Put it online with GitHub Pages

1. Create a public repository on GitHub and upload everything in this folder, including `CNAME`.
2. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. On the same page, check that **Custom domain** says `grandloveassembly.org`.
4. Where you bought the domain, add the DNS records GitHub lists in its guide, "Managing a custom domain for your GitHub Pages site".
5. Once GitHub has checked the domain, tick **Enforce HTTPS**.

## Common changes

| To change | Edit |
| --- | --- |
| Online payment link for monthly giving | `PAYMENT_LINK` at the top of `js/main.js` |
| Special school project | `PROJECT` at the top of `js/main.js` |
| Service times | "Service times" in `index.html`, and the church column in `contact.html` |
| Church story | "Our story" in `about.html` |
| Pastor's photo | Save it as `img/pastor.jpg`, then follow the note in `about.html` |
| Colours | The top of `css/style.css` |
| Account number | `donate.html` **and** the copy button in `js/main.js` |
| Any photo | Save the new one over the old one in `img/`, with the same file name |

The header and footer are repeated in all five pages, so change them in each.

## Before launch

- [ ] Add service times
- [ ] Add the pastor's photo and story
- [ ] Replace the school photos with real ones, with consent from parents
- [ ] Once all photos are real, remove "Photographs are stock images used for illustration" from each footer
- [ ] Ask the pastor to approve the new logo
- [ ] Send a small test transfer to confirm the account number

## Photo sources (Unsplash, free licence)

- `hero-church`: https://unsplash.com/photos/MsVfcHU9d_c
- `hero-school`: https://unsplash.com/photos/G5usPDdPF1M
- `pupil-writing`: https://unsplash.com/photos/83tkHLPgg2Q
- `teacher`: https://unsplash.com/photos/VC6MGt9ZoBA
- `ruler`: https://unsplash.com/photos/zzcHmwBaG0w
- `worship-leader`: https://unsplash.com/photos/29ggj4uFIl4
- `congregation, congregation-wide`: https://unsplash.com/photos/_SIrxHGnqVY
- `bible`: https://unsplash.com/photos/T5q0yhSIMms
- `classroom`: https://unsplash.com/photos/jEEYZsaxbH4
- `worship`: https://unsplash.com/photos/hmaapLhkY-4

Fonts: Libre Baskerville and Inter, both under the SIL Open Font License.
