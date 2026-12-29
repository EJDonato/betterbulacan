# Data

The site's information lives here as plain JSON files, so pages still work when government sites are slow or down. Each file is a list of entries.

## Rules for every entry

- Copy information **as written in the official source**. Don't guess or fill gaps.
- Include the **source link** and the **date you checked it** (`YYYY-MM-DD`).
- Unknown or missing? Leave the field out or use `""` (text), `[]` (list) or `null` (link). Never invent a value.
- Each `id` is unique in its file: lowercase words joined by dashes, like `city-of-malolos`.

## Checking your data

Run `npm run validate:data` before opening a PR. It checks every file against the schemas in `data/schema/`: required fields, date format (`YYYY-MM-DD`), valid links, unique ids, and that each document's and hotline's `lgu` exists in `lgus.json` or is `"province"`. It also runs as part of `npm run check`, and GitHub runs it on every PR that touches `data/`.

## Missing a field?

This format is a starting point. Unknown fields are rejected on purpose, so a new field is always a deliberate change. If your source has information that doesn't fit, put it in `notes` for now and propose the field in a PR. That PR adds it to the schema in `data/schema/`, the entries and this README. A maintainer reviews it.

## `lgus.json`: cities and municipalities

| Field            | What it is                                                                   |
| ---------------- | ---------------------------------------------------------------------------- |
| `id`             | Unique short name                                                            |
| `name`           | Official name, for example "City of Malolos"                                 |
| `type`           | `"city"` or `"municipality"`                                                 |
| `website`        | Official website                                                             |
| `better_lgu_url` | Link to its Better LGU portal (https://lgu.bettergov.ph/), or `null` if none |
| `contact`        | Phone, email or address, as written in the source                            |
| `notes`          | Anything that doesn't fit elsewhere                                          |
| `source_url`     | Where you found this                                                         |
| `last_checked`   | Date you checked the source                                                  |

## `services.json`: provincial services

| Field             | What it is                                                  |
| ----------------- | ----------------------------------------------------------- |
| `id`              | Unique short name                                           |
| `name`            | Service name, as written in the Citizen's Charter           |
| `category`        | Group it belongs to                                         |
| `requirements`    | List of requirements                                        |
| `steps`           | List of steps, in order                                     |
| `fees`            | Fees, as written                                            |
| `processing_time` | How long it takes, as written                               |
| `office`          | Office that handles it                                      |
| `contact`         | Phone, email or address                                     |
| `notes`           | Anything that doesn't fit elsewhere                         |
| `source_url`      | Link to the official document or page                       |
| `source_page`     | Page number printed in the document, so others can check it |
| `last_checked`    | Date you checked the source                                 |

## `documents.json`: transparency documents

| Field           | What it is                                                           |
| --------------- | -------------------------------------------------------------------- |
| `id`            | Unique short name                                                    |
| `title`         | Document title                                                       |
| `lgu`           | `id` from `lgus.json`, or `"province"` for the Provincial Government |
| `year`          | Year the document covers                                             |
| `document_type` | For example "Citizen's Charter" or "Annual Budget"                   |
| `url`           | Direct link to the document                                          |
| `notes`         | Anything that doesn't fit elsewhere                                  |
| `source_url`    | The page where you found the document                                |
| `date_added`    | Date you added it                                                    |

## `hotlines.json`: emergency hotlines

A wrong number can cost someone time in an emergency, so **only use official sources**: the office itself, the city or town's website, or the Provincial Government. If two official sources disagree, leave the number out and ask in the issue.

| Field          | What it is                                                             |
| -------------- | ---------------------------------------------------------------------- |
| `id`           | Unique short name                                                      |
| `name`         | Name of the office or hospital                                         |
| `lgu`          | `id` from `lgus.json`, or `"province"` if it serves the whole province |
| `category`     | `"Rescue"`, `"Police"`, `"Fire"` or `"Medical"`                        |
| `numbers`      | List of phone numbers, as written in the source, one number each       |
| `notes`        | Anything that doesn't fit elsewhere                                    |
| `source_url`   | The official page or document                                          |
| `last_checked` | Date you checked the source                                            |

## `budgets.json`: budget figures

Figures from an Annual Budget, copied **exactly as printed**, commas and centavos included, so anyone can find them in the PDF.

| Field          | What it is                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------- |
| `id`           | Unique short name                                                                             |
| `lgu`          | `id` from `lgus.json`, or `"province"` for the Provincial Government                          |
| `year`         | Budget year                                                                                   |
| `column`       | Heading of the column the figures come from, for example "Budget Year Proposed (2026)"        |
| `total`        | The total as written, for example `"9,571,233,500.00"`                                        |
| `lines`        | Lines from the same column: `name` and `amount` as written, and the PDF page as `source_page` |
| `notes`        | Which lines were copied and from which table                                                  |
| `url`          | Direct link to the budget document                                                            |
| `source_url`   | The page where you found the document                                                         |
| `last_checked` | Date you checked the figures against the document                                             |

`npm run validate:data` also checks that the lines don't add up to more than the total.
