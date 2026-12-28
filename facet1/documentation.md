---
short_title: ✅ Documentation
---

# Documentation

```{image} ../images/documentation.svg
:alt: A stylized illustration of a person with some files.
:width: 70%
:align: center
:class: dark:hidden
```
```{image} ../images/documentation_darkmode.svg
:alt: A stylized illustration of a person with some files.
:width: 70%
:align: center
:class: hidden dark:block
```

```{caution} Work in progress
For the sake of anonymity, the opening anecdote for this chapter has been replaced with a summary of key lessons from one or more interviews. Thanks for your patience as we work in the open!
```
<div style="height: 2rem;"></div>

When asked what made their project successful, the leads of one UC open-source team paused and realized they had left out a crucial factor: a core team member who isn't a programmer at all, but a technical writer.

As they described it, their technical writer doesn't just document every feature and build tutorials—they also test new features and provide essential feedback on the user experience. Because the programmers are each focused on their own corner of the codebase, the technical writer is often the only person with a bird's-eye view of the entire tool. When two developers build similar features in different ways, the technical writer catches the mismatch, ensuring the software uses consistent terminology, behaves predictably, and feels cohesive to the user.

As I talked with them, I realized that their initial oversight was also mine—they hadn’t mentioned their technical writer because I hadn’t asked about documentation. For so many of us, when we think of open source we think of code, forgetting the core role that documentation plays for newcomers and experienced users alike. Luckily, this team has not forgotten. From the way they talk about their technical writer, it’s clear that documentation is treated as just as vital to the project's success as the code itself.

Documentation serves at least three crucial functions: it helps new users and collaborators get oriented, it helps “future you” understand your own design decisions months or years from now, and it helps other developers contribute to or build upon your codebase. A lack of clear, maintainable documentation is fine for projects that you intend to keep to yourself, but it’s dangerous for a maturing project seeking user adoption.

Documentation can be tempting to neglect. In a recent survey of UC Open Source contributors, we found that documentation was the most commonly occurring challenge contributors faced, with 76% of them reporting that they frequently struggled to find the time to write documentation (https://doi.org/10.1371/journal.pone.0348894). We might speculate that that number is declining now with the emergence of AI tools for documentation. Nevertheless, the best documentation writers from now on will be the ones who use AI tools skillfully, not as a replacement for critical thinking about their users’ goals. Many of the projects we interviewed have spent countless hours refining their documentation, thinking deeply about how to make their tool accessible to a diverse base of learners.

# Structuring Content: The Diátaxis Framework

One of the most popular models for thinking about the structure of technical documentation is [Diátaxis](https://diataxis.fr/). This model creates a clear separation between different types of content with distinct goals. The core idea of Diátaxis is that users come to your documentation with essentially four different classes of needs, meaning there are four different types of documentation that serve distinct purposes:
* **Tutorials**: Lessons that gently guide a student through a learning experience.
* **How-to guides**: Protocols that address a real-world goal by providing practical directions to an already-competent user.
* **Reference**: Lists or guides that contain the facts, definitions, and other objective information needed to read the documentation and correctly operate the tool.
* **Explanation**: Guides that provide context, background, and priorities, sometimes by telling a story or presenting a perspective.

For an analogy that helps illustrate this framework, consider a cookbook. A cookbook doesn’t just contain recipes. It starts with an introduction where the author explains what makes their cuisine special and motivates their approach **(Explanation)**. Then it usually contains some foundational techniques such as how to stock your pantry, what tools you’ll need, or templates you’ll reuse in multiple recipes (e.g. salad dressing, basic bread) **(Tutorials)**. Then, of course the recipes give step-by-step instructions for making specific dishes **(How-To)**. Finally, the appendix and index list common ingredients, cooking times and temperatures, and conversions **(Reference)**. Together, these sections don’t just tell the reader what to do; they help the reader develop their skills and discernment, enabling them to creatively experiment with new techniques that go beyond the book.

Similarly, you’ll want well-rounded documentation that appeals to a diverse audience through a variety of formats. For example, PROJECT3’s documentation website (LINK) is a treasure trove of well-curated information. For each of their flagship tools, they provide SEVERAL THINGS. Their TOOL documentation includes not only THIS, but also THAT. When we discussed documentation with NAME4, TITLE for PROJECT3, THEY WERE particularly pleased with their PRODUCT. THEY SAY THEY like these better than STUFF because, “QUOTE.” These resources took many years and much community input to develop, but they are excellent examples worth aspiring to.

```{tip} AI and first-time contributors
Documentation has long been an on-ramp to open source for first-time contributors. However, AI has made it easier than ever for the developer to write exhaustive documentation quickly. Does this mean that new contributors don’t have an easy way in? We believe that it doesn’t have to. Here are some ways you can use AI for documentation while also making new contributors feel welcome.
* Continue to create [good first issues](https://goodfirstissue.dev/), especially for documentation sections that the AI can’t do perfectly, authentically, or in a way that appeals to diverse readers. (e.g. “Add more use cases” or “Make this page sound more human”.)
* Mention in your Contributing.md file that you enthusiastically invite documentation changes, even stylistic ones, such as adjustments to tone or punctuation, or trimming down verbose AI output.
* Invite contributors to create translations, instructional videos, or how-tos for specific research tasks. One way to do this would be to ensure your documentation includes clear instructions for submitting your own how-to. Some groups also use a “Show and Tell” discussion channel or webpage with links to user projects. You could even simply create an issue [tag or label](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels) such as “retrospective”, “lessons-learned”, or “experience”, and an [issue template](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository) that prompts users to reflect on their experience with the tool. And let users know that these are valuable contributions!
```

# Docs-as-code

```{caution} Work in progress
For the sake of anonymity, this section's opening is a placeholder containing a summary of key lessons from one or more interviews. Thanks for your patience as we work in the open!
```

One long-running project had thorough, well-written documentation—it was just built in the wrong format. Early on, the original author chose a proprietary word processor because it handled visual layouts and images more easily than the plain-text alternatives available at the time. For years, that worked fine while a single maintainer handled all the updates.

The problem only surfaced when that maintainer stepped back. Because the source files were locked in a proprietary format, outside contributors couldn't easily suggest edits or submit changes. Later maintainers eventually had to migrate the entire manual to a modern, open, version-controlled platform—a time-consuming effort that could have been avoided with a more collaborative format from the start.

This project is not a unique case. Many people have struggled to maintain documentation that is locked up in proprietary files on personal computers. In fact, so many people struggled with this that around the mid-2010s, a new technical documentation paradigm emerged to overcome the challenges posed by personal word processing tools: docs-as-code.

The docs-as-code philosophy asserts that documentation should be maintained with the same tools and workflows used to maintain source code. By keeping your docs close to your code, and applying the same guardrails to your docs as you do to your code, you (and your collaborators and contributors) can more easily keep your docs in sync with your code. Docs-as-code workflows usually have three core characteristics:

1. **Plaintext Formats:** Writing in lightweight markup languages like Markdown or reStructuredText rather than proprietary binary files.
2. **Version Control:** Storing documentation in Git alongside your codebase.
3. **Continuous Integration (CI):** Using automated pipelines such as GitHub Actions to test code snippets, check for broken links, and automatically rebuild and publish your documentation site whenever changes are merged.

Today, docs-as-code is the norm for open source projects. Personal word processors, and even browser-based wikis, are far less common than docs-as-code tools for open source documentation, and with good reason. Docs-as-code tools make it much easier to keep your docs moving at the speed of code.

# Navigating modern documentation tools

The ecosystem of open-source documentation tools has expanded rapidly, especially with new developments in AI. Since different tools offer different combinations of features, we'll focus on the key features available today.

**Static Site Generation:** One of the first docs-as-code tools was Jekyll, a static site generator. Static site generators convert folders of Markdown files (or another markup language) into HTML and CSS files that can easily be deployed as a website. Today, there are many static site generators out there, including some that are designed specifically for creating documentation websites. They tend to have nice features for documentation sites such as a version picker and automatic "Previous/Next" navigation. Examples include Starlight, MkDocs, and Docusaurus.

**Multi-Format Publishing:** A variation on static site generation, some publishing tools will convert a Markdown project to other formats in addition to HTML+CSS, including PDF, Word, or LaTeX. Examples include Quarto, MyST/Jupyter Book, and Sphinx.

**Code Documentation:** Some tools will parse your structured code comments and export them to your documentation website. As long as you use the appropriate syntax, these tools will generate attractive and organized reference material. Examples include Sphinx (Python), Doxygen (C/C++/R), TypeDoc (TypeScript/JavaScript), and Javadoc (Java).
API Sandbox Generation: If your project exposes a web API, there are tools you can use to generate an interactive sandbox in the browser where users can test endpoints live. Examples include OpenAPI/ Swagger and Redoc.

**Diagrams-as-Code:** Why limit Markdown exports to text? Some tools will convert correctly-structured markdown files into flowcharts or architecture diagrams, making diagrams easy to version-control and update. Examples include Mermaid.js, PlantUML, and Graphviz.

**What You See Is What You Get (WYSIWYG) Editing:** Some modern documentation tools can present markdown files to the user with the familiar look and feel of word processors. These provide an intuitive editing interface while still being Git version-controlled behind the scenes. Examples include GitBook, Mintlify, and ReadMe.

**CI/CD and Other Workflow Integration:** GitHub Actions is the quintessential CI/CD tool, making it easy to check, build, and deploy your docs following an event such as a merge or a pull request. The GitHub Actions community is huge, with a wide variety of clever actions available. There are also standalone applications for GitHub and other version control platforms that are tailor-made for automating documentation. Examples include Deepdocs, Mintlify, Promptless, and Documatic.

# LLMs.txt

There are a number of documentation tools that incorporate AI to make it easier than ever to generate documentation. But what about ingesting documentation? LLMs can have a difficult time reading documentation websites, which may contain decorative elements, ads, or javascript that just gets in the way.

LLMs.txt is an emerging standard that makes it easier for LLMs to navigate through your documentation. This is a Markdown file placed at the root of a documentation website that gives LLMs a structured overview of your project without web navigation clutter. Note that not all AI tools consistently respect llms.txt yet. The benefits to you are modest, but they are easy to capture if you already use an automated documentation workflow. Generating an llms.txt file helps ensure AI assistants give users accurate guidance on your software.



# Related resources

::::{grid} 12 12 12 12

:::{grid-item}
:columns: 2

```{image} ../images/ospo_link.svg
```
:::

:::{grid-item}
:columns: 10
Want to learn more about documentation? Check out these related resources.
:::
::::

* [Awesome Docs (GitHub)](https://github.com/testthedocs/awesome-docs)
  * A community-curated directory of documentation tools, static site generators, linters, style guides, and best practices.

* [Diátaxis](https://diataxis.fr/)
  * A systematic, lightweight framework for authoring and organizing technical documentation around four distinct user needs: tutorials, how-to guides, reference, and explanation.

* [docToolchain](https://doctoolchain.org/docToolchain/v2.0.x/)
  * An open source collection of scripts and tools built around AsciiDoc and jBake that streamlines creating, maintaining, and publishing docs-as-code workflows.

* [Producing Open Source Software: Documentation](https://producingoss.com/en/producingoss.html#documentation)
  * A chapter in Karl Fogel's foundational open source handbook outlining practical guidance on making user and developer documentation available and effective for a project.

* [The Birdaro Training Program: Working with OS Projects to Reduce Their Documentation Debt (Part 1)](https://www.cscce.org/2026/05/26/the-birdaro-training-program-working-with-os-projects-to-reduce-their-documentation-debt-part-1/)
  * Reflections from the Birdaro training program for open source projects on creating community playbooks.

* [The Birdaro Training Program: Working with OS Projects to Reduce Their Documentation Debt (Part 2)](https://www.cscce.org/2026/05/26/the-birdaro-training-program-working-with-os-projects-to-reduce-their-documentation-debt-part-2/)
  * See above.

