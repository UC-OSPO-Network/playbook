---
short_title: ✅ Introduction
---

# Introduction

```{image} images/umbrella_logo.svg
:alt: The UC OSPO Network logo, modified so that it appears to be holding an umbrella.
:width: 70%
:align: center
```

```{caution} Work in progress
Anecdotes from interviewees have been anonymized while we finalize the the text of the playbook. Thank you for your patience as we conduct our work in the open!
```

The PROJECT1 team is driven by an ambitious mission: MISSION. “The PROBLEM is a huge problem,” says NAME1, JOB TITLE FOR PROJECT1. “ADDITIONAL COMMENT ON THE PROBLEM.”

PROJECT1 provides... FEATURES... IMPACT

PROJECT1’s ambitious vision has always been an asset, attracting FUNDING and a vibrant, energized community. From YEAR to YEAR, the PROJECT1 project grew quickly, funded by FUNDER. This funding not only went toward code development, but also robust community activities, including ACTIVITIES. While the team had a sustainability plan from the beginning, they’d hoped that FUNDING SOURCE would always be a significant source of funding.

But continued grants did not materialize. By YEAR, the PROJECT1 team had no funds with which to maintain the infrastructure they’d spent YEARS years building, let alone expand it. Meanwhile, with no budget for community events, their in-person meetings were replaced by virtual gatherings. These virtual meetings lacked the same energy the in-person events had had. “QUOTE ABOUT MOVE TO ONLINE,” says NAME1.

This problem was compounded by… ADDITIONAL PROBLEM. The future of PROJECT1 looked uncertain, if not downright grim.

The story of PROJECT1 will sound familiar to many academic creators of research tools. From Unix to C to GNU and Linux, from the early days of the web to industry-standard tools for chip design, statistical analysis, and machine learning, academic open source has been responsible for some of the most disruptive technologies ever created. And yet this incredible success belies a crisis that threatens the progress of global knowledge: a crisis of sustainability.

# The sustainability crisis

It has been estimated that [94% of companies use open source software (OSS)](https://www.linuxfoundation.org/research/ospo-2024). Some of us joke that the other 6% simply don’t realize that they’re using it. OSS appears just about everywhere, including in critical applications for finance, health, transportation, and the internet. However, it is well-established that much of this critical infrastructure is extremely vulnerable, a reality illustrated by this xkcd comic:

```{figure} images/dependency_xkcd.png
:alt: An X K C D cartoon showing a complex tower of technology with the caption 'All modern digital infrastructure.' At the bottom of the tower is a thin, precarious stick labeled 'A project some person in Nebraska has been thanklessly maintaining since 2003'.
:width: 70%
:align: center
:class: fig-caption-text
:class: extra-top-padding

xkcd comic number 2347 by Randall Munroe [https://xkcd.com/2347/](https://xkcd.com/2347/)
```

This situation is no joke, however. In March 2024, the tech world was shocked by a [critical near-miss cyberattack on XZ Utils](https://www.nytimes.com/2024/04/03/technology/prevent-cyberattack-linux.html), a utility in the Linux open-source operating system. Apparently, the perpetrator had spent at least two years cultivating the overburdened package maintainer’s trust, until they finally became a co-maintainer themselves. The malicious code, had it not been discovered by a fastidious user shortly after its release, would have compromised all computers that include the SSH package, which includes most Linux computers–Linux being the most widely used operating system in data centers and supercomputers.

In the age of AI, OSS security is a greater concern than ever. Cyberattacks are happening at a [higher volume and speed than ever before](https://www.crowdstrike.com/en-us/global-threat-report/), and while AI is very good at detecting vulnerabilities, it has revealed more vulnerabilities in everyday software than even AI-assisted humans can fix quickly. Several [major bug bounty programs have paused or shut down](https://labs.cloudsecurityalliance.org/research/csa-research-note-oss-disclosure-system-strain-20261007-csa/) because the volume of AI-submitted bugs exceeded the maintainers' ability to process them. Many of these bug reports are likely genuine vulnerabilities, meaning that attackers are armed with new weapons, while duplicate reports and low-quality reports are draining precious maintainer time.

But open source sustainability is not just a cybersecurity or efficiency issue: it’s also a social issue. A large proportion of open source maintainers are [overworked, underpaid, and battling burnout](https://mirandaheath.website/report-on-burnout-in-open-source-software/). A [2024 survey of over 400 open source maintainers](https://www.sonarsource.com/the-2024-tidelift-maintainer-impact-report.pdf) found that 60% had considered leaving open source, and that 60% are not paid for their work, though 44% would like to be. The data suggest that academic open source maintainers are no exception--surveys show that the majority of research software contributors lack sufficient funding to support software development activities for their research (https://doi.org/10.7717/peerj-cs.963), and in a qualitative study of open source labor, one maintainer used the term “catastrophic success” to describe the challenges of scaling a popular project (https://doi.org/10.1145/3449249).

# Sustaining open source together


As an academic open source creator or maintainer, you may feel overwhelmed by the demands on your time. The pressure to publish, experiment, teach, learn, keep your users happy, and serve your community can easily feel unmanageable. It can also feel like there’s a “hidden curriculum” to open source: social norms around collaboration and sponsorship that no one ever taught you, but that successful projects seem to just magically know.

Here’s the good news: there are a lot of people who want to help. This book was designed to expose the hidden curriculum of sustaining academic open source. We–both as the authors of this book and the UC OSPO Network–are here to help you find and leverage the sustainability opportunities at your disposal.

Various definitions of open source sustainability have been proposed (e.g. [OSAOS](https://osaos-book.codeforscience.org/), [Daniel Katz](https://danielskatzblog.wordpress.com/2018/09/26/fundamentals-of-software-sustainability/), [SustainOSS](https://sustainoss.org/about/)), but the gist of them is this: a sustainable project is a living thing, adaptable, persistent, and resilient to challenge or uncertainty. As technology and user needs evolve, a sustainable project resists obsolescence, and either stays relevant or grows increasingly useful to a community of users and contributors. This playbook is designed to help you cultivate a sustainability mindset–keeping an eye out for opportunities, and making time for activities with long-term payoffs.

> A sustainable project is a living thing, adaptable, persistent, and resilient to challenge or uncertainty.

This book is divided into four sections, which we call the four facets of sustainability, directly inspired by the four facets presented in the [It Takes a Village framework by Lyrasis](https://lyrasis.org/it-takes-a-village/):

* Discoverability: How people find your project and navigate it once they're there.
* Funding: How to keep your project going after the initial grant runs out.
* Community: Making your project inviting and equitable so people will want to join.
* Product design: Making your codebase and your strategy conducive to collaboration.

```{image} images/facets_new.svg
:alt: A diagram showing the four facets of sustainability with decorative pictures above each.
:align: center
:width: 100%
:class: dark:hidden
```
```{image} images/facets_new_dark.svg
:alt: A diagram showing the four facets of sustainability with decorative pictures above each.
:align: center
:width: 100%
:class: hidden dark:block
```

Academic open source creators are a diverse group. To reflect their varieties of experience, we interviewed UC researchers who have found innovative ways to sustain (or thoughtfully sunset) their OSS at UC, and incorporated the interviews into this book. Sustaining OSS at UC may feel daunting, but you are not alone. There are other researchers who have navigated these hurdles already, and we’ve collected their stories here for you.

```{figure} images/interview.svg
:alt: A stylized illustration of a person at a laptop with a microphone, recording an interview.
:figwidth: 70%
:align: center
:class: fig-caption-text
:class: dark:hidden
:class: extra-top-padding

You can skip straight to the [interviews](interviews/jon_balkind.md) if that's what you're here for!
```

```{figure} images/interview_dark.svg
:alt: A stylized illustration of a person at a laptop with a microphone, recording an interview.
:figwidth: 70%
:align: center
:class: fig-caption-text
:class: hidden dark:block
:class: extra-top-padding

You can skip straight to the [interviews](interviews/jon_balkind.md) if that's what you're here for!
```

You may feel tempted to skip straight to facet #2, Funding. While the facets can be read in any order, we encourage you not to focus exclusively on funding. Plenty of well-funded projects have fizzled out, and plenty of scrappy projects have achieved remarkable success. Some of the projects we interviewed for this book only received their first grant years after achieving a global following. In open source, as in life, money isn’t everything.

Things looked grim for PROJECT1 in 2020, but they did not simply throw up their hands in despair. They tried a lot of things, and we’ll keep returning to their sustainability experiments throughout this book. UC is a treasure trove of expertise on academic open source innovation, having spurred billion-dollar open source projects such as Ceph and Databricks, as well as countless smaller projects that are nevertheless having a big impact. We interviewed UC creators and maintainers who’ve been through the wringer: projects big and small, young and old, software and hardware. We will share their secrets for success, as well as our observations on how AI is changing the way academic open source projects operate. While our conversations with UC creators were wide-ranging, ultimately we sought to get to the bottom of one fundamental question: **what makes academic open source thrive?**

<div style="height: 2rem;"></div>

```{hint} Footnote: what is open source?
Many people–including academic creators–assume "open source" simply means projects whose code or hardware designs are available online. In reality, publicly posted code is still under the creator's copyright. Without a license, others cannot legally run, modify, or share it. While about 97% of licensed academic code uses an open source license, only 30% of academic code has a license at all, leaving 70% legally ambiguous and difficult to reuse or commercialize ([https://doi.org/10.48550/arXiv.2506.18359](https://doi.org/10.48550/arXiv.2506.18359)).

Open source actually means an invention is released under an open source license. Just as a driver's license grants legal permission to drive under certain conditions, an open source license grants legal permission to use, modify, and redistribute software. [Roughly 120 licenses are approved by the Open Source Initiative]([https://opensource.org/licenses](https://opensource.org/licenses)), though only a handful are widely used, such as MIT, Apache, and GPL. While their terms vary, they all protect the four freedoms originating from the [free software movement](https://www.fsf.org/history/):

* Freedom 0: Run the program for any purpose.
* Freedom 1: Study and modify the source code.
* Freedom 2: Redistribute copies to help others.
* Freedom 3: Distribute your modified versions.

Together, these two movements are sometimes called FLOSS (Free, Libre, and Open Source Software). Beyond legalities or efficiency, free software advocates like Richard Stallman frame this as a moral imperative: people have the right to understand, modify, and share their tools. We use the term "open source" in this book, but we share that core ethos—that open source is fundamentally about autonomous communities of learners collaborating without vendor constraints.

```


## Related resources
::::{grid} 12 12 12 12
:::{grid-item}
:columns: 2
```{image} images/ospo_link.svg
:width: 80%
```
:::
:::{grid-item}
:columns: 10
Looking for more resources similar to this playbook? Check out these related works.
:::
::::

* [Open UC Hardware Advice](https://ouch-advice.github.io/)
    * A collection of resources on Open Source Hardware in research, teaching, and practice, from the perspective of UC experts; includes talks, interviews, and reusable materials for open source hardware projects.
* [The Turing Way](https://book.the-turing-way.org/)
    * An open-source, community-driven handbook on how to make data science reproducible, ethical, collaborative, and accessible for everyone.
* [GitHub open source guides](https://opensource.guide/)
    * A handbook on growing and sustaining open source software projects. Created and curated by GitHub, along with input from community reviewers.
* [CHAOSS practitioner guides](https://chaoss.community/about-chaoss-practitioner-guides/)
    * CHAOSS (Community Health Analytics in Open Source Software)’s Practitioner Guides contain advice for maintainers and practitioners about assessing and strengthening open source project health.
* [SustainOSS Podcasts](https://sustainoss.org/podcasts/)
    * SustainOSS is a community dedicating to supporting open source maintainers and the health of open source projects. They have several active and archived podcast series on OSS sustainability.
* [It Takes a Village from Lyrasis](https://itav.lyrasis.org/)
    * A practical guide for OSS sustainability, rich with case studies and interviews, geared toward open-source software projects serving cultural and scientific heritage organizations.
* [Producing Open Source Software: How to Run a Successful Free Software Project](https://producingoss.com/en/producingoss.html)
    * Karl Fogel's guide to running an open source project, covering a broad range of technical and social considerations.
* [OSAOS Handbook](https://osaos.codeforscience.org/)
    * A handbook with reflections from open source leaders, created during a hackathon in 2018.


