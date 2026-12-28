---
short_title: ✅ Licensing at UC
---

# Licensing at UC

```{image} ../images/licensing_plain.svg
:alt: A stylized illustration of two people on laptops surrounded by the MIT and Apache logos.
:width: 70%
:align: center
```

*This guide is not meant to provide legal advice or replace consulting with an attorney or other professional. The information contained in this guide is provided for informational purposes only, and should not be construed as legal advice on any subject matter. The contents of this guide contain general information and may not reflect current legal developments or address your situation. If you require legal advice, please consult with your attorney. No attorney-client relationship is created between you and the authors of this guide or University of California.*


```{caution} Work in progress
For the sake of anonymity, this chapter's opening is a placeholder containing a summary of key lessons from one or more interviews. Thanks for your patience as we work in the open!
```
<div style="height: 2rem;"></div>

When UC researchers talk about open-source licensing, two contrasting patterns come up again and again: the informal path and the by-the-book path.

On the informal path, a lab builds a promising tool, picks a permissive license on its own, and releases it directly into an existing open-source community without ever consulting the Technology Transfer Office (TTO). In rare cases, everything aligns—the project gains rapid adoption, attaches itself to a larger community, and becomes successful enough that the university never questions how it was released. Looking back, researchers who took this route often feel that waiting for standard institutional approval would have killed the project's momentum before anyone adopted it.

The problem is that this path relies heavily on luck. Selecting a license without regard to university policy carries real legal and institutional risk.

Because of that risk, many researchers choose the by-the-book path: disclosing their software to the TTO from the start and following university procedure. Historically, however, doing the right thing hasn't always been easy. Because traditional TTO workflows were built around patents rather than open-source software, researchers have sometimes run into major delays or licensing terms that didn't fit how open-source communities actually operate. Even when those projects eventually worked through the hurdles and succeeded, the process left many creators frustrated.

Despite how different these two experiences feel, they point to the same core lesson for anyone building open-source software inside a university: the fastest way to grow is to attach your project to a larger, existing community—and your license can make or break that partnership.

Proper licensing is critical for long-term collaboration. If you bypass university policy, you expose yourself and your project to unnecessary risk. At the same time, if you accept a restrictive license that clashes with community norms, you can accidentally alienate the very contributors you are trying to attract. For the best chance of success, your license must be compatible with both your community's goals and university policy.

UC has improved its support for open source in recent years. The university has released more guidance for open-source creators, and the UC OSPO Network has raised institutional awareness of non-traditional technology transfer pathways. Nevertheless, UC’s processes are still not perfect. Both UC and the UC OSPO Network are striving to keep up with fast-moving trends and developments in this space, while also protecting the university from unmanageable risk.

By presenting what UC can offer with respect to licensing, we hope this chapter will empower you to use UC resources wisely, and to understand why the policies are what they are. With this knowledge, you can engage in more productive discussions with your TTO, instead of getting frustrated and circumventing them. In our experience with TTO personnel, they are genuinely looking for win-win solutions.

# The licensing decision flow
All decisions about licensing should be made in partnership with your TTO. The purpose of this guide is not to replace the TTO, but to help you understand when and why you should talk to your TTO, and to help you prepare for a productive conversation.

When choosing a license for software or hardware you’ve created, the typical decision flow looks something like this:
1. Disclose your invention
2. Assess patentability and existing patents
3. Determine copyright ownership
4. Agree upon project goals
5. Choose a licensing scheme

A thorough treatment of open source licensing is beyond the scope of this book. Rather than try to provide a systematic overview of open source licensing (e.g. permissive vs. copyleft), we will focus on these above steps, and how they work at UC. We refer to several more systematic overviews in the references section.

## Step 1: Disclose your invention

Many researchers seem to believe that the TTO only exists to assist with commercialization, and if they are not interested in commercialization, then they have no need for the TTO. This is untrue! The TTO exists to assist all researchers, and there’s never a bad time to talk to them. Many TTO personnel, as well as the UC OSPO Network, are happy to provide consultations, even about small things. If the idea of reaching out to your TTO is intimidating, feel free to reach out to the UC OSPO Network first. We can then introduce you to the TTO and help explain your situation to them.

In some cases, you may be _required_ to contact your TTO. Inventions to which the university might own the intellectual property (IP) must be disclosed to your TTO. This includes [any invention that was created with university funds, facilities, or support, and/or anything that was created within the scope of employment of a UC employee](https://www.ucop.edu/research-policy-analysis-coordination/policies-guidance/intellectual-property/patent-policy-faqs.html) (with some exceptions). Of course, it is unrealistic to file an invention disclosure for every handout, slide deck, or Python script you produce at work. Therefore, a realistic rule of thumb is to ask whether the project might be useful to people outside your own team. If so, then you are legally obligated to disclose the invention to your TTO. Even if you don’t want to commercialize the software, somebody else might want to, and you could ultimately face legal consequences for failing to disclose the invention.

In some cases, the TTO might simply look over your materials, ask you some questions, and then give you a thumbs up to proceed with your desired licensing plan. In other cases, they may ask you to fill out an invention disclosure form. You can see an example disclosure form from UC Berkeley’s Intellectual Property & Industry Research Alliances office [here](https://ipira.berkeley.edu/researchers/intellectual-property-protection/software-disclosures). These forms typically ask for 5 things:
* A summary of the invention
* Your co-authors
* Your funding sources
* The project’s dependencies
* The project’s commercial potential

Your TTO and the UC OSPO Network can help you determine these fields if you are unsure about them. For example, we have software tools that will analyze your dependencies, dig out the licenses, and determine the terms under which you can redistribute that code.

## Step 2: Assess patentability

Often the first question the TTO will want to resolve is whether your project contains patentable material. If you and your TTO agree that there is nothing patentable in the project, that tends to simplify matters. If there is patentable material, this need not be a roadblock, but it will need to be a conversation.

Research hardware is more likely to be considered patentable material than research software. Additional key indicators of patentability are that the invention solves a specific technical problem with a technical solution; produces an unexpected or non-obvious result; replaces a known trade-off; can be described with concrete, reproducible architecture; and has not been publicly disclosed. Your TTO can help you assess whether your invention meets these criteria.

Software patents are less common than hardware patents. Obtaining a software patent entails meeting somewhat stricter requirements. Software is more commonly protected by copyright. Copyright protects the expression of an idea, meaning two people can invent the same feature but if they implement (i.e. express) the idea differently, then both implementations can be copyrighted. When we talk about software licensing, we are generally referring to copyright.

Nevertheless, software patents do exist and they are important in many industries. If your invention might be patentable, your TTO will probably instruct you to keep your work private until an agreement about the intellectual property can be reached. If this happens, just follow their instructions and reach out to the UC OSPO Network if you feel that the process is taking too long or is in some other way unacceptable. Usually, in our experience, the TTO is happy to comply with your wishes for how the intellectual property will be handled.

## Step 3: Determine copyright ownership

```{image} ../images/copyright.svg
:alt: A stylized illustration of a person holding a document that says "Copyright Regents of the University of California".
:width: 50%
:align: center
```

It’s very likely that you don’t have the right to license your code however you wish, unless you are [a student producing work for a class](https://www.ucop.edu/research-policy-analysis-coordination/policies-guidance/intellectual-property/intellectual-property-as-a-student-at-the-university-of-california-faq.html). The IP rights likely belong to the UC Regents; see the UC’s [Copyright Policy](https://copyright.universityofcalifornia.edu/resources/copyright-ownership.html) and [Patent Policy](https://www.ucop.edu/innovation-transfer-operations/innovation/training-and-education/uc-patent-policy.html) to learn more. You can choose your own license only if you own the copyright rights to your work, as described in the UC Copyright Policy. In that case, you would put your own name in the license. For work you produced as a UC researcher, you would change the licensor name to “Regents of the University of California”, unless otherwise directed by the TTO.

Your funder may also have some intellectual property rights to your work, regardless of whether they are a foundation, company, or the government. They may not be willing to release those rights to you. On the other hand, your sponsor may have stipulated that the code must be made open source. Your TTO and Sponsored Projects Office can help you understand your funder obligations.

You may have contributors and collaborators who also have copyright ownership in the project. If you are working with colleagues at other universities, national labs, or companies, their institutions may own the IP for the code they write. That means you cannot unilaterally choose or change the project’s license without their sign-off, and your TTO may need to coordinate an inter-institutional agreement with theirs. As your project grows and you begin accepting outside contributions, it’s also worth setting clear terms up front. Most open source projects rely on an [“inbound = outbound” model](https://todogroup.org/resources/guides/a-guide-to-outbound-open-source-software/#legal-and-governance-considerations) (meaning contributions are automatically submitted under the same license as the project), while larger or more complex projects sometimes use a Developer Certificate of Origin (DCO) or a Contributor License Agreement (CLA). Your TTO and the UC OSPO Network can help you figure out which approach makes sense for your team.

Finally, your project may contain dependencies that have their own terms and conditions. When creating code or an app, developers often include libraries or other code written by third parties. For example, the python package manager or GCC compiler may add or install code that is necessary to compile or run your code. Each of the dependencies is under its own license. This can introduce license compatibility issues.

A license incompatibility occurs when licenses have conflicting requirements. Typically, in open source, a license conflict arises when you include code under a [copyleft](http://opensource.com/resources/what-is-copyleft) open source license or under a closed license. Copyleft licenses require that derivative works (modifications) must be made available under the copyleft license. This is problematic if you wish to use a more permissive license like the BSD or MIT which allows users to choose the license they wish to use with their derived work. (And of course, if you don't like the idea of somebody doing whatever they want with your code--including selling it--then open source may not be for you.)

It’s important to know what dependencies are included with your code and the licenses of those dependencies. This includes code that is compiled into your code. If you are unsure if there are license incompatibilities or unsure how to comply with the license terms of your dependencies, you can reach out to your TTO or the UC OSPO Network. We have software tools that will analyze your dependencies, dig out the licenses, and determine the terms under which you can redistribute that code.

```{tip} Licensing and generative AI
If you are using generative AI tools to help write code for your own open source project, you are stepping into one of the most unsettled areas of software licensing today. Adding AI-generated code to your codebase currently raises two major legal dilemmas:
* Copyright ownership: Open source licensing relies on copyright, and U.S. Copyright Office guidance maintains that [works created entirely by AI without meaningful human authorship cannot be copyrighted](https://www.copyright.gov/newsnet/2025/1060.html). If you don’t hold copyright over a piece of code, it is unclear whether you can legally license it, and where the line falls for human-edited, AI-assisted code is still largely unclear.
* Hidden license obligations: Because coding models are trained on massive amounts of existing code, they can occasionally generate snippets that closely resemble code under copyleft or proprietary licenses. Unlike traditional third-party packages, these snippets don't come with a manifest or license file, making potential license conflicts difficult to detect.

Courts, policymakers, and the broader open source community are still actively working through these questions, and clear legal precedent does not yet exist. The UC OSPO Network and university TTOs are watching this conversation closely. If AI-generated code makes up a significant part of your project, flag it early when you talk to your TTO so they can help you navigate the latest university guidance.
```

## Step 4: Agree upon project goals
While it may sound simple, this step is often the trickiest. Steps 1-3 are about figuring out who belongs at the discussion table. This step is about actually having the discussion.

In a way, this whole book is about helping you and your team agree on your project goals. Consider the different funding models presented in facet 2 and contribution models presented in facet 4. Do you have the passion and the bandwidth to keep this project afloat? If yes, where will your users, contributors, and sponsors come from? If no, would you be happy to pass it off to someone else? Are you interested in commercializing the technology yourself? How would you feel if someone else set out to commercialize it? We call these sustainability conversations and both the UC OSPO Network and your TTO will be happy to have them with you. Ultimately, your license is not a sustainability strategy. It should be deliberately chosen to support your sustainability strategy.

## Step 5: Choose a licensing scheme

Many folks try to do this step first. As we have illustrated in this workflow, the question of which license(s) actually comes last, after you have sorted out the who and the why.

When choosing a license, a few rules of thumb are almost universally true:

* Use software licenses for software. Use non-software licenses (such as Creative Commons licenses) for non-software works (such as documentation).
* Never attempt to write your own software license.
* Stick to the most common open source licenses (e.g., MIT, the BSD licenses, Apache 2.0, the Mozilla Public License, GNU LGPL, the GNU GPL licenses, and AGPL). Do not use quirky or unusual licenses.

While these rules of thumb apply to any software developer, your choices as a UC researcher are further shaped by university IP policies. For works owned by the UC Regents or resulting from funded research, you must consult with your TTO. The UC Regents have created an OSS Chart of recommended open source licenses for different use cases. The Apache and GPLv3 variants are patent granting licenses and are disfavored when releasing code. Please consult with UC’s [OSS Chart and the OSS Chart Companion](https://security.ucop.edu/resources/open-source-software-licensing.html) when considering licenses.

Depending on your project, you may end up with a licensing scheme rather than a single license. For instance, you might use different licenses for your code, documentation, and datasets. You can even have multiple licenses within the code itself: if you directly reuse someone else’s code, its license terms may require you to release those lines, that file, or even your entire codebase under a specific license. In cases like this, you may need a LICENSES folder instead of a single LICENSE file, containing the full text of each license along with a note explaining how they apply.

We refer you to the references at the end of this chapter for advice on choosing a license, and please come talk to us or your TTO to learn more!








# Modifying (Contributing to) an Existing Open Source Project

There may be times when you wish to contribute to an open source project. You may want to fix a bug, add a feature, or otherwise get involved.

Before you contribute, you need to determine: (1) who (you or UC Regents or your research funder) owns the proposed contribution and (2) if the project license is acceptable to you and the copyright owner.

If you own the code, you are free to contribute, but you should consider whether the project’s license is acceptable to you. Consider how you want your contribution used, and whether you are required to grant patent rights. In addition, you should check to see if there is a separate contributor agreement. Some projects have a separate agreement or require a Developer Certificate of Orgin.

If the contribution is owned by the UC Regents, then you will need to consider:
1. Whether the project license is considered low or high risk by UC Regents (see UCOP's [OSS Chart and the OSS Chart Companion](https://security.ucop.edu/resources/open-source-software-licensing.html)) and
2. Whether there is high value or patentable material in the contribution.

Both of these factors should be considered before contributing. Even if the license is low risk, if you are contributing a new feature or module that contains a novel method to implement that feature (for example a new security feature), you or the University may want to patent that feature. Generally, contributing a small bug fix (that does not add a new feature) under a low risk license is not an issue. If you wish to contribute to a project that is under a high or moderate risk license, you should reach out to your TTO.

If the code is a result of work done under a research grant, you must contact your TTO.  Research grants often come with conditions on how research results may be licensed/disclosed.

# Trademarks
While copyright licensing typically governs reuse of code, your project’s style assets such as a name and logo are primarily governed by trademark law. Securing a trademark can help users differentiate between your product and competitors who build on it. For example, Elastic’s 2019 lawsuit against Amazon centered on trademark infringement and false advertising over offerings such as “Amazon Elasticsearch Service” and “Open Distro for Elasticsearch”. Whatever funding model you choose for your project, your brand identity is one of your most valuable assets.

Newer projects choosing a project name and/or logo should do their due diligence first. Make sure that the project name is not already trademarked by another organization, and does not mean something unexpected in another language. Unless directed otherwise by your TTO, do not include "UC" or other UC trademarks, as this may cause confusion or limit what you can do with it. Your campus TTO can help you search existing trademark databases to check whether your project name is already trademarked.

Mature projects should consider registering a trademark. You can always protect your "commonlaw" trademark with a ™, indicating an unregistered trademark. However, these trademarks are only valid within the geographic area where they are used in commerce, and they are more difficult to enforce for a variety of reasons. A registered trademark (®) is one that has been registered with the United States Patent and Trademark Office (USPTO), and is more enforceable. Projects with a large community and/or notable competition should consider registering a trademark, and fiscal sponsors may require it. Mature projects may also wish to publish trademark guidelines in their repositories. These guidelines clearly outline how the community can and cannot use your project's trademarks.

Your campus TTO can answer your questions about trademark law. Working with your TTO to establish and protect a recognizable brand will set you up for long-term success.


# Related resources

::::{grid} 12 12 12 12

:::{grid-item}
:columns: 2

```{image} ../images/ospo_link.svg
```
:::

:::{grid-item}
:columns: 10
Want to learn more about open source licensing? Check out these related resources.
:::
::::

## Open Source Licensing at UC
- [Open Source Software (OSS) Resources](https://security.ucop.edu/resources/open-source-software-licensing.html)
  - UC Office of the President's (UCOP) official open source licensing guidelines. This includes a guide to managing OSS at UC, and a chart to help you determine the risk level of modifying and/or redistributing code with a certain license.

- [UC Policy on Copyright Ownership](https://copyright.universityofcalifornia.edu/resources/copyright-ownership.html)
  - UC’s official policy on who owns creative and scholarly works.

- [UC Policy on Inventions, Patents, and Innovation Transfer](https://www.ucop.edu/innovation-transfer-operations/innovation/training-and-education/uc-patent-policy.html)
  - The framework outlining how UC manages patentable inventions developed using university facilities, funds, or employment.

- [UCLA Technology Development Group's Copyright guide](https://tdg.ucla.edu/about/faq/copyright)
  - The UCLA TTO's guide to copyright ownership at UC, which describes the policy in plain language.

## General Overviews of Open Source Licensing
⚠️**IMPORTANT**⚠️: These resources can provide foundational knowledge, but UC resources and policies will always supersede these more generic resources.

- [The Turing Way: Licensing](https://book.the-turing-way.org/reproducible-research/licensing)
  - The Turing Way’s chapter on licensing includes sections on license compatibility, ‘ethical source’, data licenses, open hardware licenses, and licensing machine learning models.

- OSS Watch: [Open source development - an introduction to ownership and licensing issues](http://oss-watch.ac.uk/resources/iprguide) and [What kind of licence should I choose?](http://oss-watch.ac.uk/resources/licdiff)
  - OSS Watch is an independent advisory organization that provides advice on open source. These articles covering basic concepts quickly, and then discuss the practical nuances and pitfalls of choosing a license.

- [GitHub Open Source Guides: Legal Considerations](https://opensource.guide/legal/)
  - A practical guide detailing legal considerations, copyright, and licensing for open source maintainers, drawn from real-world practitioner experiences.

- [Morin, Urban, and Sliz (2012) – “A Quick Guide to Software Licensing for the Scientist-Programmer”](https://doi.org/10.1371/journal.pcbi.1002598)
  - An overview of academic open source licensing, introducing key terms, concepts, and commonly-used licenses, as well as some advice on working with university TTOs.


## Licensing Open Source Hardware
⚠️**IMPORTANT**⚠️: These resources can provide foundational knowledge, but UC resources and policies will always supersede these more generic resources.

- [OSHWA: Best Practices for Open Source Hardware 1.0](https://oshwa.org/resources/sharing-best-practices/)
  - A beginner-friendly guide outlining the fundamentals of open hardware licensing and key differences between hardware and software licenses.

- [Montón and Salazar (2020) – “On Licenses for [Open] Hardware”](https://doi.org/10.1109/DCIS51330.2020.9268619)
  - A practical and comprehensive review of open hardware licensing concepts, hardware-specific legal considerations, and case studies that walk the reader through licensing options for two hypothetical projects.

- [Beldiman (2019) – “From Bits to Atoms: Does the Open Source Software Model Translate to Open Source Hardware?”](https://digitalcommons.law.scu.edu/chtlj/vol35/iss2/3/)
  - For those seeking a deep dive into the law of open source hardware, consider this comprehensive analysis of the issues from a professor of IP law.

See also the Turing Way reference in the “General Overviews” section above, which includes a section on hardware licensing.