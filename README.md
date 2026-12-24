# forkready web

**A public board showing how ready the Stellar ecosystem appears for the next network upgrade.**

![Status](https://img.shields.io/badge/status-planned-lightgrey.svg) [![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

> **Status:** planned. There is no code or data here yet. Work starts when the main tool can check several projects and print JSON. The main project is [forkready/forkready](https://github.com/forkready/forkready).

## Why this exists

Before each vote on an upgrade, the same question comes up: is everyone ready? [forkready](https://github.com/forkready/forkready) will collect the answers, and this site will put them on one page that anyone can read and share.

## What we are building

| Page | What it shows |
|---|---|
| Board | Every listed project, its result, and the upgrade date with its source |
| Project | The version found, the file it came from, and what to update |
| Upgrade | What changes and which versions it needs |
| Correction | How a team can fix or explain its entry |

## How it fits together

```mermaid
flowchart LR
    A[Public code] --> B[forkready]
    C[Upgrade rules] --> B
    B -->|JSON| D[web]
    D --> E[Teams and validators]
    E -->|our entry is wrong| F[Correction issue]
```

## Decisions and why

- **No ranking.** The board helps teams get ready. A league table would make them hide.
- **"Appears" stays in every label.** Public code may differ from what a team runs.
- **"Unknown" is not "not ready".** They look different and are counted separately, because mixing them would mislead validators.
- **Every entry links to the file it came from.** A team can check our work in one click.

## First version

It is finished when all of these are true:

- [ ] The board is built from saved results.
- [ ] Ready, not ready and unknown are counted separately.
- [ ] Every entry shows its source file and when it was checked.
- [ ] A team can open a correction in one click.
- [ ] It works on a phone, with a keyboard and with a screen reader.

Planned layout:

```text
src/pages/        board, project, upgrade, correction
src/components/   result, counts, last checked
sample/           saved results
```

The planned language is TypeScript. The framework will be chosen in the first design issue.

## Roadmap

| Stage | Work |
|---|---|
| 1 | Board from saved results |
| 2 | Project and upgrade pages |
| 3 | Search and filters |
| 4 | History, to compare one upgrade with the next |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. In short: pick an open issue, say you are taking it, keep the pull request to that one issue, and include a test.

We plan to apply to the [Stellar Wave on Drips](https://www.drips.network/wave/stellar), where contributors earn points for finished issues. **This repository is not listed there yet.** Until it is, contributions are welcome but earn no Drips points.

## Security

Please do not open a public issue about a security problem. [SECURITY.md](SECURITY.md) explains what to do.

## Related projects

This is one of six open-source projects that help people check whether the Stellar software they depend on is safe. Each one works alone.

| Project | Problem it looks at |
|---|---|
| [impostorwatch](https://github.com/impostorwatch/impostorwatch) | Fake packages that imitate official ones |
| [auditmatch](https://github.com/auditmatch/auditmatch) | Audited code that changed after the audit |
| [domainwarden](https://github.com/domainwarden/domainwarden) | Project websites taken over by attackers |
| [ledgersentry](https://github.com/ledgersentry/ledgersentry) | Ledger data that no longer adds up |
| [contractcontact](https://github.com/contractcontact/contractcontact) | Contracts with no way to reach their owner |

## License

[Apache License 2.0](LICENSE)
