# Data lives as JSON files in the repo

**Status:** Accepted · **Date:** 2026-12-21

The site's information (cities and municipalities, provincial services, transparency documents) is stored as JSON files in `data/`. We don't use a database, a CMS or live calls to government websites. The pages are built from these files ahead of time, so the site keeps working when government sites are slow or down. Every change goes through a pull request that another volunteer can review and check against its source. Anyone can also see the full history of what changed and when.

## Other options we considered

- **A database or CMS.** Easier for people who don't use GitHub, but it costs money to run, needs accounts and someone to look after it, and changes are harder to review in public.
- **Reading government sites live.** Always current, but the pages break when those sites change or go down, and the information can't be checked before it's shown.

## What this means

- Each data file has a schema in `data/schema/`. Run `npm run validate:data` before opening a PR.
- Changing a field means changing the schema, the entries and `data/README.md` together.
- People who don't use GitHub can post what they found on Discord, and a volunteer adds it.
