# Les Private Serpong

[Visit the website](https://lesprivatserpong.com/) · [Browse math lessons](https://lesprivatserpong.com/matematika-igcse-a-level/) · [Watch on YouTube](https://www.youtube.com/@rudiberlians)

Mr Rudi (Rudi Berlian) teaches mathematics, physics, and chemistry from primary through senior high school (SD, SMP, and SMA). Families can use this Indonesian-language site to watch a sample lesson, see student results, and ask about online tutoring or in-person sessions in BSD, Serpong, Alam Sutera, and nearby areas.

[![Desktop homepage showing Mr Rudi, the subjects he teaches, and the WhatsApp contact button](docs/screenshots/home.png)](https://lesprivatserpong.com/)

## What families can do

- **Explore the lessons.** The [homepage](https://lesprivatserpong.com/) covers the national curriculum, TKA preparation, Singaporean Math, Cambridge, Edexcel, and IB. It also features [student results](https://lesprivatserpong.com/#siswa), [schools students attend](https://lesprivatserpong.com/#sekolah), [textbooks](https://lesprivatserpong.com/#buku), and [answers for parents](https://lesprivatserpong.com/#tanya-jawab).
- **Find a worked example.** The [IGCSE and A Level library](https://lesprivatserpong.com/matematika-igcse-a-level/#topik) groups 52 free videos into nine topics. Students can pick an individual lesson by title and duration or open a whole playlist.
- **Ask about availability.** The [contact form](https://lesprivatserpong.com/#kontak) turns the selected school level, subjects, lesson format, curriculum, and area into a WhatsApp draft. Parents can review and edit the message in WhatsApp before sending it.

## Screenshots

### Mobile

<p>
  <img src="docs/screenshots/mobile-home.png" width="32%" alt="Mobile homepage with Mr Rudi’s introduction and WhatsApp button">
  <img src="docs/screenshots/mobile-math.png" width="32%" alt="Mobile IGCSE and A Level page with a sample differentiation lesson">
  <img src="docs/screenshots/mobile-whatsapp.png" width="32%" alt="Mobile form showing a WhatsApp draft for online IGCSE mathematics and physics lessons outside Tangerang">
</p>

<details>
<summary>Desktop gallery · Video lessons, topic index, textbooks, and WhatsApp</summary>

### Sample lesson and playlists

![Differentiation lesson beside eight mathematics playlists](docs/screenshots/video-lessons.png)

### IGCSE and A Level topic index

![Mathematics page with the first three differentiation videos and their durations](docs/screenshots/math-library.png)

### Textbook collection

![Mr Rudi’s textbooks and workbooks grouped by school level and curriculum](docs/screenshots/books.png)

### WhatsApp inquiry

![Desktop contact section with lesson preferences and the generated WhatsApp message](docs/screenshots/whatsapp.png)

</details>

## Run locally

The site uses static HTML, CSS, and vanilla JavaScript. It runs without a build step, database, or package installation. With Python 3 available, run this command from the repository root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open the [local homepage](http://127.0.0.1:8000/) or the [local math library](http://127.0.0.1:8000/matematika-igcse-a-level/). Press `Ctrl+C` to stop the server.

Use HTTP to test the embedded player. Opening the HTML file directly switches the sample lesson to a YouTube link. The WhatsApp buttons use the live contact number even during local testing.

## Where to make changes

| Change | Files |
| --- | --- |
| Tutoring details, student results, books, FAQs, and form options | [index.html](index.html) |
| Video topics, YouTube links, and durations | [matematika-igcse-a-level/index.html](matematika-igcse-a-level/index.html) |
| Layout, colors, responsive breakpoints, and reduced motion | [style.css](style.css) |
| Mobile menu, video playback, WhatsApp draft, and floating contact button | [script.js](script.js) |
| Photos, lesson thumbnails, and the MATHDICINE sharing image | [images/](images/) |
| Self-hosted Schibsted Grotesk font | [fonts/](fonts/) |
| Search and link previews | Both HTML files, [robots.txt](robots.txt), and [sitemap.xml](sitemap.xml) |
| README images | [docs/screenshots/](docs/screenshots/) |

When changing the shared CSS or JavaScript, update the corresponding `?v=` value in both HTML files so returning visitors get the new version. When adding lessons, check the topic totals, homepage links, and video count on both pages.

## Deployment

The production host checks the `main` branch daily at **02:00 WIB (UTC+7)**. The scheduled job pulls the latest changes and copies the website files. For an immediate release, open **Git Version Control → Manage → Pull or Deploy** in cPanel, choose **Update from Remote**, verify the commit, then choose **Deploy HEAD Commit**.

[.cpanel.yml](.cpanel.yml) defines the manual deployment. The scheduled job has a separate copy list. Keep both lists in sync when adding a new top-level website file or directory. The README and its screenshots stay outside the public site.
