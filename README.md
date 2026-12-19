# Shadab Khan’s portfolio

The site is a static website. Everything runs in the browser, with no accounts, analytics, build commands, API keys, or paid services required to preview it. External links require internet access. The email button opens the visitor’s configured email app. The adjacent copy button works without an email app.

## Review privately first

1. Download Shadab-Khan-Preview.html and double-click it to open in Chrome or Edge. If your file viewer shows plain text or disables interactions, save the file and open it in your browser.
2. Test all three **View case study** buttons. In Energy, drag the slider or use the arrow keys to compare the 24 hours. Open the chart data and Power BI dashboard. Press Escape to close.
3. Check **View resume** and **Download PDF**. The public PDF excludes your phone number and identifies Deloitte as a Forage simulation. Check the text and confirm that you want your email, photo, education, grade, and linked profiles public.
4. Extract Shadab-Khan-Portfolio.zip to edit the actual website. Double-click index.html to preview changes locally. The separate single-file preview is a snapshot of the delivered version and does not update when you edit the ZIP contents.

## Publish only after approving the design

Creating a public GitHub repository makes its contents public, even before Pages is enabled. Keep the private original resume and any other personal files out of the repository.

1. Sign in to [GitHub](https://github.com/) as **Shadab-Khan07**.
2. Open [New repository](https://github.com/new). Choose your personal account as the owner. Use the exact repository name `shadab-khan07.github.io` and choose **Public** for free hosting. If this repository already exists, back it up and review it before replacing any files.
3. For a new repository, enable **Add README** and click **Create repository**. Open **Code → Add file → Upload files**.
4. From the extracted ZIP, drag **index.html**, **style.css**, **app.js**, **data.js**, and the entire **assets** folder into the upload area together. Keep the folder structure intact. The guide in README.md is optional. Leave the ZIP and separate HTML preview on your computer.
5. Choose **Commit changes** on the main branch. Check that index.html is at the top level alongside assets. If you see only a folder with the portfolio name, the files are one level too deep.
6. Go to **Settings → Pages → Build and deployment**. Under **Source**, choose **Deploy from a branch**. Select **main**, choose **/ (root)**, and click **Save**. Leave Custom domain empty. If that source is already selected, check the deployment under Actions.
7. Wait for the Pages deployment to finish. This can take up to ten minutes. Open [https://shadab-khan07.github.io/](https://shadab-khan07.github.io/) in a private window. Test the navigation, case studies, external links and PDF again. Share the Pages address with recruiters.

## Edit without changing the design

| What you want to change | Where to edit |
| --- | --- |
| Project copy, metrics, chart values, tools and repositories | data.js → projects |
| Email, profile URLs, degree, dates and grade | data.js → contact fields and education |
| Skills, work history and certificate links | data.js → skills, experience and certifications |
| Name, role line, intro, location, About, logos or search metadata | index.html |
| Colors, typography and layout | style.css |
| Navigation behavior, dialogs, charts and motion | app.js |
| Resume | Replace assets/Shadab-Khan-Resume.pdf with a public-safe PDF. Update the page count in index.html if needed. |
| Portrait | The original photo is assets/shadab.webp. Its outline is tailored to this photo in index.html. A new photo needs a matching SVG outline or a transparent cutout with the clip path removed. |

Open the extracted folder in VS Code and edit the text inside quotation marks. Keep commas, quotation marks and brackets in place. For a new project, copy one entire project object including its braces, separate objects with a comma and set a unique id. Set repo to the repository name under your GitHub handle. Use a 2:1 WebP cover in assets. The chart expects a positive numeric series and one label per number. Remove the optional dashboard entry unless there is a real screenshot. Save and refresh index.html. You can edit existing files directly with the pencil button on GitHub after publishing. Commit updates to main to redeploy.

**Troubleshooting.** For a 404, check the account name, repository name, main branch, root folder and lowercase index.html. For missing images, check capitalization and the assets folder. If old content appears, check the latest Pages deployment under Actions and refresh with Ctrl+F5. LinkedIn may require sign-in.

## Sources and credits

- [Energy forecasting](https://github.com/Shadab-Khan07/Energy-Consumption-Forecasting-Optimization), [seasonal agriculture](https://github.com/Shadab-Khan07/Seasonal-Agriculture-performance-Analysis) and [doctor visits](https://github.com/Shadab-Khan07/Healthcare-Analytics-for-Doctor-Visits). The energy dashboard is the original Power BI export. The chart values come from the project data and notebooks. The header graphics and illustrated project covers are decorative.
- Project results are historical comparisons. The energy notebook used the evaluation period during tuning. A separate later period would be needed to confirm new-data performance.
- Credentials link to the three LinkedIn posts listed in the supplied resume. The internship dates use the resume and the 2026 project materials. The Forage entries describe simulations.
- DM Sans by the DM Sans Project Authors is bundled under the SIL Open Font License in assets/OFL.txt. Keep that file with the fonts.
- [Official GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) and [publishing source settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
