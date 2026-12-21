# Data

The site's information lives here as plain JSON files, so pages still work when government sites are slow or down. Each file is a list of entries.

## Rules for every entry

- Copy information **as written in the official source**. Don't guess or fill gaps.
- Include the **source link** and the **date you checked it** (`YYYY-MM-DD`).
- Unknown or missing? Leave the field out or use `""` (text), `[]` (list) or `null` (link). Never invent a value.
- Each `id` is unique in its file: lowercase words joined by dashes, like `city-of-malolos`.
- The entries in these files are **examples, not real data**. Replace them with real ones.

## Missing a field?

This format is a starting point. If your source has information that doesn't fit, put it in `notes` and open an issue or PR proposing a new field. Your PR can add the field to the entries and to this README. A maintainer reviews it.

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

| Field             | What it is                                          |
| ----------------- | --------------------------------------------------- |
| `id`              | Unique short name                                   |
| `name`            | Service name, as written in the Citizen's Charter   |
| `category`        | Group it belongs to                                 |
| `requirements`    | List of requirements                                |
| `steps`           | List of steps, in order                             |
| `fees`            | Fees, as written                                    |
| `processing_time` | How long it takes, as written                       |
| `office`          | Office that handles it                              |
| `contact`         | Phone, email or address                             |
| `notes`           | Anything that doesn't fit elsewhere                 |
| `source_url`      | Link to the official document or page               |
| `source_page`     | Page number in the document, so others can check it |
| `last_checked`    | Date you checked the source                         |

## `documents.json`: transparency documents

| Field           | What it is                                                        |
| --------------- | ----------------------------------------------------------------- |
| `id`            | Unique short name                                                 |
| `title`         | Document title                                                    |
| `lgu`           | `id` of the city or municipality it belongs to (from `lgus.json`) |
| `year`          | Year the document covers                                          |
| `document_type` | For example "Citizen's Charter" or "Annual Budget"                |
| `url`           | Direct link to the document                                       |
| `notes`         | Anything that doesn't fit elsewhere                               |
| `source_url`    | The page where you found the document                             |
| `date_added`    | Date you added it                                                 |
