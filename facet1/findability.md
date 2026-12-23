---
short_title: ✅ Findability
---

# Findability


```{image} ../images/discover.svg
:alt: A stylized illustration of a person at a laptop, imagining a cursor clicking a hyperlink.
:width: 70%
:align: center
:class: dark:hidden
```

```{image} ../images/discover_dark.svg
:alt: A stylized illustration of a person at a laptop, imagining a cursor clicking a hyperlink.
:width: 70%
:align: center
:class: hidden dark:block
```

```{caution} Work in progress
Anecdotes from interviewees have been anonymized while we finalize the the text of the playbook. Thank you for your patience as we conduct our work in the open!
```

Like many open source projects, PROJECT2 began with an itch that only a developer could scratch. In this case, that developer was NAME2....

“I'm a complainer,” NAME3 jokes, “and NAME2 is a doer.”... So NAME2 got to work. …

The new software needed a new name. NAME2 originally called it PROJECT2.2. NAME3 recalls, “USERS COMPLAINED ABOUT THE NAME.” So as the new project began to take off, … it needed a new name. Again. The team finally landed on PROJECT2, BECAUSE REASONS.

Hindsight is 20/20: PROJECT2 turned out to be PROBLEMATIC... IN ANOTHER SITUATION, NAME4 says, “QUOTE ABOUT THE NAME” (LINK).

Nevertheless, PROJECT2 had gained traction, surpassing NUMBER OF users in YEAR, and to this day being a core component of PROJECT2.3. So the team kept the name, and the project remains PROJECT2.

# Brand recognition

PROJECT2 succeeded despite its name, not because of it. Choosing a suitable name is just one piece of discoverability—the characteristics that make it easy for users to find your project and navigate it once they’re there. To nurture a thriving community, you need more than a public git repository; you need findability, which includes a strong name, recognizable branding, and a clear citation. Even as AI changes how researchers look for tools, the fundamentals of findability—making your project easy for both humans and AI assistants to locate and recognize—remain tried and true.

As the PROJECT2 story illustrates, you’ll first want to think carefully about your name. Share it with others and ask what they think. You’d be surprised how many stories we’ve heard about projects who realize belatedly that their name, or a term they’ve coined, means something inappropriate in another language or in certain subcultures of the internet. Your name should also be unique and memorable, so co-opting an existing English word is inadvisable.

It’s something of a running joke in academia that collaborations become official only once they have a logo. But the truth is, logos work (https://doi.org/10.1016/j.jbusres.2012.07.011, https://doi.org/10.3390/bs15040502)! They make your tool instantly recognizable on conference slides, posters, and GitHub repositories. If you’re not comfortable creating professional SVG (Scalable Vector Graphics) designs in a vector-based image design tool such as Inkscape, then consider finding a graphic designer on your campus, on freelancing websites such as Fiverr, or on the Open Source Design job board, where you can advertise both paid and unpaid opportunities (https://opensourcedesign.net/jobs).

As you develop your project’s brand, make sure to check in with your campus’ Technology Transfer Office (TTO). They can tell you whether your name, logo, or other assets are too similar to any existing trademarks. We’ll talk more about trademarks in the Licensing section.

Nowadays, many researchers discover tools through LLMs and AI-powered search. Fortunately, the best way to get surfaced by AI is the same as getting noticed by people: leave a clear, public footprint. Models rely on publicly accessible text—such as clear documentation, informative READMEs, published papers, and open discussions on forums or GitHub—to understand what a tool does and when to recommend it. Incidentally, many of the maintainers we talked to stressed the importance of keeping your communications public (see the Communication section). In the age of AI, this practice has a double benefit: it helps humans and AI tools to find your work.

# Citability

:::{div}
:class: dark:hidden
:width: 70%
:align: center
![A stylized illustration of data nodes connected in a network on a computer.](../images/data_connections.svg)
:::

:::{div}
:class: hidden dark:block
:width: 70%
:align: center
![A stylized illustration of data nodes connected in a network on a computer.](../images/data_connections_darkmode.svg)
:::

When asked what metrics they track, the number 1 response from the creators we interviewed was citations. Citations lead to credibility, visibility (both to humans and LLMs), and potentially more resources. Unfortunately, only between 31% and 43% of software mentions in the literature involve formal citations (https://doi.org/10.1002/asi.23538). While ensuring that your software and/or papers are properly cited may seem like a chore, the UC Libraries and the UC OSPO Network provide robust support to make it easier.

To boost your citations, you’ll want one or a few (up to 3 or 4) reference citations that everybody points to. Let’s call these "seminal citations". Traditionally, seminal citations were almost always academic papers. Today, software developers have a choice: your seminal citation(s) can be a paper, or the software itself.

Even as more research institutions begin to recognize software as a first-class academic output (e.g. [ADORE](https://sfdora.org/), [DORA](https://sfdora.org/)), there are still justifiable reasons why you might prefer to use a research paper for your seminal citation. Papers are more likely to be cited correctly and thus recorded correctly in indices such as Google Scholar and Scopus. Everyone knows how to cite a paper, including citation managers and AI assistants. Citing papers is familiar and easy, and if you ask people to cite software, they might feel confused, daunted, and tempted to leave no citation at all. For these and other reasons, it’s still common practice–and not a bad practice–to direct users to cite your paper(s), not your software.

If you don’t have a research paper but you want a citable paper, you may want to consider writing a software paper. A software paper is a paper solely about a piece of software (there are also hardware papers and data papers). These papers are usually much shorter than a typical research paper, sometimes just one or two pages. The length and format will depend on whether you are submitting to a traditional journal that also accepts software papers, such as
[PLOS One](https://journals.plos.org/plosone/) or [PeerJ](https://peerj.com/), the software track of a traditional journal, such as [Bioinformatics'](https://academic.oup.com/bioinformatics) Application Notes, or a journal that specializes in software papers, such as the [Journal of Open Source Software (JOSS)](https://joss.theoj.org/), the [Journal of Open Research Software (JORS)](https://openresearchsoftware.metajnl.com/), or [SoftwareX](https://www.sciencedirect.com/journal/softwarex). JOSS is a particularly popular open-access software journal that does not charge any article processing charges (APCs), though JOSS papers are not indexed in Web of Science or Scopus, so users of these commercial tools will not see them. The Software Sustainability Institute maintains a [list of journals that accept software papers here](https://www.software.ac.uk/top-tip/which-journals-should-i-publish-my-software). Some open-source hardware journals include [Hardware](https://www.mdpi.com/journal/hardware), [HardwareX](https://www.hardware-x.com/), and the [Journal of Open Hardware](https://ojs.lib.uwo.ca/index.php/openhardware/index).

If you simply want a DOI or other [persistent identifier](https://support.orcid.org/hc/en-us/articles/360006971013-What-are-persistent-identifiers-PIDs) and do not wish to bother with peer review, consider writing up a short software paper and submitting it to a preprint server such as arXiv, or depositing your software paper in [eScholarship](https://escholarship.org/), UC’s open access institutional repository. As with preprints, most journals will allow you to publish an article that you’ve already deposited in eScholarship, so you’ll be okay if you decide to publish elsewhere later.

There are also compelling reasons why you may instead wish to use the software itself as your seminal citation. The most obvious of these is that you may (rightly) feel that you shouldn’t have to write a whole paper just to get a citable artifact. You may also wish your software product to get the attention it deserves, and not bury it in a paper. If you are comfortable running the risk that some people and machines might make minor mistakes when citing your software, then using a software citation as your seminal citation will save you a lot of time and energy. See the checklist below for tips on making software citation easier for your users.


```{tip} Software citation checklist for developers
Here is a checklist for you as a creator of research software, paraphrased from the [FORCE11 Software Citation Implementation Working Group’s](https://zenodo.org/records/3479199) [checklist for developers](https://zenodo.org/records/3482769).
* **Provide a human-readable suggested software citation.** Put this in your README and/or other documentation and keep it up-to-date.
* **Add a machine-readable citation metadata file to your repository.** We recommend a CITATION.cff file, which you can easily generate using the [CFFinit](https://citation-file-format.github.io/cff-initializer-javascript/#/) tool. You may also consider including a codemeta.json file, which captures even more software metadata, and is also easy to create online through the [CodeMeta Project website](https://codemeta.github.io/create/).
* **Assign a license to the software.** More on this in the licensing section later.
* **Provide a clear version number.** Mature projects, or projects that simply wish to use an industry standard versioning system, may consider using the [SemVer standard](https://semver.org) for semantic versioning. Open source, git-tracked projects that do not use formal versioning can be cited using the git commit hash. If you do not wish to use semantic versioning, consider stating in your README that users should cite the commit hash of the version they used ([Katz et al. 2019](https://doi.org/10.48550/arXiv.1905.08674)).
* **Clarify authorship.** Provide a clear set of authors, and ensure all contributors are aware of the authorship criteria. If yours is a community-driven project, make clear the intellectual property (IP) rights of authors and contributors as well.
* **Procure a persistent identifier.** There are two good ways to do this:
    * Obtain a DOI through a data repository. For one-off projects that are finished, you can deposit a zip archive of your code in any data repository that accepts code and a DOI will be generated. For ongoing projects, consider using a repository with GitHub integration, such as Zenodo. (For non-GitHub version control platforms, you can still manually deposit new versions, or use the Zenodo API.) All ten UC campuses have institutional subscriptions to the Dryad data repository. Dryad does not accept software, but if you are publishing a dataset and associated code, you can deposit both in Dryad and Dryad will create a Zenodo deposit for you.
    * Another persistent identifier that is less well-known, but is designed for software, is the SWHID. Your code may already be present in the Software Heritage Archive, meaning you may already have a SWHID persistent identifier for your code.
* If for some reason the above options are not adequate for your purposes, you can use the [California Digital Library's EZID service](https://ezid.cdlib.org/) to mint your own DOIs. However, this option is more suitable for organizations than for individuals, as DOIs should be stewarded in perpetuity.
```

Here’s an example of a complete software citation. Whether you want users to use
a DOI, a SWHID, or a commit hash is up to you, but you should give instructions
in your README that make it easy for your users to generate a citation like this
one.

```{image} ../images/citation.png
:alt: An illustration of a proper software citation, with arrows pointing to the fact that it names the authors, provides a DOI, and provides version numbers, using SemVer semantic versioning or a git hash. The citation reads as follows: Bear, Oski and Bruin, Josephine. (2026). UCCool [software] version 1.2.3. Zenodo. https://doi.org/10.1234/zenodo.1234567.
:align: center
```

## Determining authorship

One of the most common challenges in citing software is figuring out who wrote it. As a developer or creator of academic software, it’s your responsibility to make clear who are the authors of the software, who are the contributors, and the implications of each. We recommend having a formal conversation with your team about authorship criteria, using some standard set of roles or criteria such as the [CRediT taxonomy](https://credit.niso.org/), the [ICMJE authorship guidelines](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html), or the [COPE guidelines on authorship disputes](https://publicationethics.org/guidance/guideline/how-handle-authorship-disputes-guide-new-researchers). Even if you aren’t publishing a paper, your README should recommend a software citation with clear authors.

Many open source projects have contributors as well as authors. Recognizing these contributions improves inclusivity and morale, but that doesn’t have to mean that everyone who submits a bug report becomes an author. If you publish a paper, consider putting contributors who don’t meet the authorship criteria in your acknowledgements section. The [All Contributors](https://github.com/all-contributors/app) project also makes it easy to showcase who contributed to your repo and in what ways. The All Contributors specification has been implemented [on GitHub](https://github.com/all-contributors/app), in [an R package](https://docs.ropensci.org/allcontributors/), and as a [command-line tool](https://github.com/all-contributors/cli). Finally, if you use a chat space with channels such as Discord or Zulip, consider creating a #gratitude, #kudos, or similar channel where you can express your thanks to volunteers, and/or where they can thank you.

```{figure} ../images/all_contributors.png
:alt: A screenshot showing a website with cards that each lists a contributor's name, shows their portrait, and lists their roles, such as "Tyler Benning - Maintenance; Code; Design".
:figwidth: 100%
:align: center
:class: fig-caption-text

Example of a website that showcases their contributors using the All Contributors app (source: https://allcontributors.org/).

```

# Archival

All projects have a beginning and an end. Even if you don’t have time to maintain your tool anymore, you should still archive the work so others can find it and potentially build on it with confidence. If you’ve already made your code citable with a DOI, you’ve done most of the work of archival. Here are a few more recommendations for tidily sunsetting your work.

* Archive the repository on your public version control platform (e.g. GitLab, GitHub, etc.). This makes it read-only, and makes clear to readers that it is no longer being actively developed.
* Indicate the status of the project in your README. Consider adding a ‘project status’ badge such as those on [repostatus.org](https://www.repostatus.org/).
* Notify your community of collaborators that you are no longer maintaining the software.
Make sure your persistent identifier points to a scholarly repository that promises to steward your code for as long as possible (typically scholarly repositories guarantee 5-10 years).

Many of the UC OSPO Network’s staff and volunteers are affiliated with UC libraries. If you have any questions about citation or archival, please reach out to us or attend our [office hours](https://ucospo.net/events/#coworking-office-hours-ongoing).


## Related resources

::::{grid} 12 12 12 12
:::{grid-item}
:columns: 2
```{image} ../images/ospo_link.svg

```
:::
:::{grid-item}
:columns: 10
Want to learn more about scholarly preservation of software? Check out these resources.
:::
::::


### Software Citation

- [Sharing Research Software: Reproducible, Citable, and Discoverable](https://ucospo.net/research-software-citable-discoverable/)
    - A carpentries lesson on software discoverability, developed by the UC OSPO Network.

- [cffinit](https://citation-file-format.github.io/cff-initializer-javascript/)
  - A web-based form tool that guides users through creating and validating
    `CITATION.cff` (Citation File Format) files for their repositories directly
    from a browser.

- [cffconvert](https://github.com/citation-file-format/cffconvert)
  - A command-line utility and Python program designed to validate
    `CITATION.cff` files and convert them into standard bibliographic formats
    like BibTeX, RIS, EndNote, and CodeMeta.

- [FORCE11 Software Citation Checklist for Authors](https://doi.org/10.5281/zenodo.3479198)
  - A practical, step-by-step checklist to help researchers properly cite
    software used in their academic publications.

- [FORCE11 Software Citation Checklist for Developers](https://doi.org/10.5281/zenodo.3482768)
  - Best practices for software developers on how to make their software
    discoverable, identifiable, and straightforward for others to cite.

- [Software Citation Implementation Challenges](https://doi.org/10.48550/arXiv.1905.08674)
  - An academic white paper exploring the ongoing technical, cultural, and
    institutional hurdles to proper software citation. Includes current
    consensus on many challenging scenarios and "edge cases".

### Authorship & Contributor Agreements

- [CRediT Taxonomy](https://credit.niso.org/)
  - The Contributor Roles Taxonomy (CRediT) provides a high-level classification
    system featuring 14 distinct roles to recognize varied contributions to
    scholarly work beyond traditional authorship.

- [ICMJE Authorship Guidelines](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html)
  - Recommendations from the International Committee of Medical Journal Editors
    defining criteria and responsibilities for authors and non-author
    contributors in academic publishing.

- [COPE Guidelines on Authorship Disputes](https://publicationethics.org/guidance/guideline/how-handle-authorship-disputes-guide-new-researchers)
  - A resource and practical guide from the Committee on Publication Ethics
    (COPE) explicitly designed to help new researchers navigate, prevent, and
    resolve disagreements over academic authorship.

- [All Contributors Project](https://github.com/all-contributors/app)
  - An open-source tool and specification that automates the process of
    acknowledging all types of project contributors directly within a
    repository.

- [Contribution vs. Credit vs. Authorship for Software](https://danielskatzblog.wordpress.com/2019/01/23/contribution-vs-credit-vs-authorship-for-software/)
  - A blog post exploring the distinctions between software contributions and
    qualifying for formal academic authorship.

### Software Papers

- [eScholarship](https://escholarship.org/)
  - The University of California’s open-access institutional repository and
    scholarly publishing platform. Administered by the California Digital
    Library, it hosts over 100 open-access journals and provides UC researchers
    with services to publish, store, and disseminate academic papers,
    monographs, and conference proceedings.

- [Journal Open Access Lookup Tool (JOLT)](https://jolt.cdlib.org/)
  - A searchable lookup database created by the California Digital Library that
    helps University of California authors determine which academic journals are
    covered by systemwide open-access agreements, specifying the tier of funding
    or discount available for each title.

- [UC OSC Open Access Publishing Agreements and Discounts](https://osc.universityofcalifornia.edu/for-authors/publishing-discounts/)
  - A central directory hosted by the UC Office of Scholarly Communication
    detailing institution-wide negotiated discounts, membership privileges, and
    cost-coverage policies for Article Processing Charges (APCs) across various
    scholarly publishers.

- [SSI List of Journals Accepting Software Papers](https://www.software.ac.uk/top-tip/which-journals-should-i-publish-my-software)
  - A curated list from the Software Sustainability Institute of academic
    journals that accept and publish peer-reviewed papers about software.

### Succession Planning & Archival

- [UC Berkeley Succession Planning Toolkit](https://hr.berkeley.edu/grow/grow-your-impact/services-offered/succession-planning-academic-and-administrative-departments)
  - A toolkit to assist academic and administrative departments with succession
    planning before or during staff departures.

- [CHAOSS Practitioner Guide: Getting Started with Contributor Sustainability](https://www.chaoss.community/practitioner-guide-contributor-sustainability/)
  - A guide to the key metrics for understanding a project's sustainability through the lens of having enough contributors.

- [CHAOSS Practitioner Guide: Getting Started with Sunsetting an Open Source Project](https://www.chaoss.community/practitioner-guide-sunset/)
  - A guide to deliberately and responsibly sunsetting an open source project.

### Repositories

- [Dryad](https://datadryad.org/)
  - An open-access data repository where CDL and the 10 UC campuses hold
    institutional memberships, allowing researchers to deposit research datasets
    for free with free curation services. Dryad does not accept code, but the
    Dryad interface includes options to deposit your code on Zenodo as you
    deposit your dataset (also free).

- [Zenodo](https://zenodo.org/)
  - A generalist data and code repository with robust GitHub integration to
    automatically generate DOIs for software releases.

- [Software Heritage](https://www.softwareheritage.org/)
  - A universal, long-term source code archive seeking to preserve the global
    software landscape. Users can search the platform to see if their code has
    already been archived and assigned a Software Heritage Identifier (SWHID).

- [Re3data](https://www.re3data.org/)
  - A global registry indexing thousands of research data repositories,
    including those specific to a particular field of study. While it is focused
    on data repositories, many of the repositories listed also accept code.
