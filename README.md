# math-test

An objective, sourced survey of the history of mathematics, starting with antiquity. A disposable personal test repository.

Scope: years up to and including 1900, with the current focus on antiquity. Not limited to the West: China, India, the Islamic world, Japan, Babylonia, Egypt, Mesoamerica and other regions are included. Only objective facts. The source for each entry is the primary literature itself — the work written by the mathematician, or, for anonymous material, the papyrus, tablet, or text itself. Websites and secondary literature are not cited as sources; links, where given, go only to digital reproductions, critical editions, or translations of the primary literature. No interpretation, evaluation, or narrative embellishment. Dates are given as ranges with the basis for the dating (manuscript date, estimated date of composition, lifetime, and so on), not asserted as single years where the evidence does not support that.

The timeline is split by era so that no single file grows without bound:

- [Before 1000 BCE](timeline/b20000-b01001.md)
- [1000–1 BCE](timeline/b01000-b00001.md)
- [1–500](timeline/00001-00500.md)
- [501–1000](timeline/00501-01000.md)
- [1001–1500](timeline/01001-01500.md)
- [1501–1700](timeline/01501-01700.md)
- [1701–1800](timeline/01701-01800.md)
- [1801–1900](timeline/01801-01900.md)

Primary texts are stored under `texts/`, one directory per work, named with a five-digit year prefix (`b00300-` for 300 BCE, `00820-` for 820 CE, `b20000-` for 20000 BCE), with a subdirectory per language (`el/`, `en/`, `zh/`, and so on) inside. The original-language text is included where obtainable, together with an English translation where a public-domain or free-license one exists; each file states its edition, translator, source and license.

Verification: `npm test` checks the Markdown format (chronological order, a primary source on every entry, scope up to 1900, no evaluative wording).
