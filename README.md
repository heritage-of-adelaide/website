# The Society for Recording the Heritage of Adelaide

Jekyll builds the static site from the HTML layouts, shared stylesheet, and content files in this repository. GitHub Pages publishes from the root of `main`. The custom domain is configured in GitHub Pages and recorded in `CNAME`.

## Edit in Pages CMS

1. Sign in to [Pages CMS](https://app.pagescms.org/) with GitHub and select `heritage-of-adelaide/website`. Choose the branch you want to edit. Pages CMS reads the forms from that branch’s `.pages.yml`.
2. Open **Homepage** to edit the masthead. Under **Sections**, add, remove, or reorder sections and edit each section’s heading, text, and optional image. The Contents menu follows that order. If you remove the catalogue introduction, the record list moves to the end of the homepage. Open **Noticeboard** and use **Notices** to add, remove, or reorder items. Each notice has its own title, text, and status line.
3. To add a catalogue page, open **Records**, select **New entry**, choose a site, and enter a unique catalogue ID. Choose a media type and pick a matching file. Add descriptive alternative text for images, a transcript for audio, or WebVTT captions for video when available. The form accepts exact or approximate dates and leaves unknown dates and times blank.
4. If the place is new, add it under **Sites** first. Its site slug must be unique. Enter the latitude and longitude in decimal degrees. All records for that site show a live OpenStreetMap preview pinned at those coordinates. The shared zoom level is set in `_config.yml`.
5. Save the entry. Pages CMS commits to the selected branch. A save on `main` publishes after GitHub Pages builds it. Use another branch for changes that need review.

New pages use the site slug and catalogue ID in their address. The existing wool stores record keeps its original URL. Keep site slugs and catalogue IDs stable after publication.

## Preview locally

With Ruby and Bundler installed, run:

```sh
bundle install
bundle exec jekyll serve
```

Open [the local preview](http://localhost:4000/). For a build without a server, run `bundle exec jekyll build`. Output goes into `_site/`.

The homepage content lives in `_data/`, sites in `_sites/`, catalogue records in `_records/`, and uploads in `assets/`. The shared record layout lives in `_layouts/record.html`. Update `.pages.yml` alongside changes to the editable fields.
