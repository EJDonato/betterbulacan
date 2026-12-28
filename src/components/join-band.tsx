import Image from 'next/image';
import Link from 'next/link';
import { CONTAINER_CLASS, DISCORD_URL } from '@/lib/site';
import { cn } from '@/lib/utils';
import angat from '../../public/photos/angat-norzagaray.jpg';

const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';

// The photos' licences ask for a visible credit with the author and licence.
export const PHOTO_CREDITS = {
  barasoain: {
    author: 'Tagaaplaya',
    url: 'https://commons.wikimedia.org/wiki/File:Barasoain_Church_2023.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: BY_SA_4,
  },
  angat: {
    author: 'patrickroque01',
    url: 'https://commons.wikimedia.org/wiki/File:Angat_River_(Norzagaray,_Bulacan;_04-28-2021).jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: BY_SA_4,
  },
};

type Credit = (typeof PHOTO_CREDITS)['angat'];

// The Angat River photo fades in from white at the top and into the footer's navy at the bottom.
export function JoinBand({
  credits = [PHOTO_CREDITS.angat],
}: {
  // Every photo on the page, so one line credits them all.
  credits?: Credit[];
}) {
  return (
    <section className="band bg-navy-ink relative overflow-hidden text-white">
      <div className="absolute inset-x-0 top-0 h-[380px] md:h-[640px]">
        <Image
          src={angat}
          alt="The Angat River in Norzagaray at dusk"
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[35%_30%] md:object-[50%_30%]"
        />
        <div className="to-navy-ink absolute inset-0 bg-linear-to-b from-white via-white/0 via-35% md:via-40%" />
        <div className="from-navy-ink/0 to-navy-ink absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b" />
      </div>
      <div
        className={cn(
          CONTAINER_CLASS,
          'relative flex flex-wrap items-center justify-between gap-x-16 gap-y-4 pt-[290px] pb-6 md:gap-y-6 md:pt-[470px] md:pb-14',
        )}
      >
        <div className="flex flex-[1_1_560px] flex-col gap-1.5 md:gap-2.5">
          <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-[2.125rem]">
            Built by Bulakeños, for Bulakeños
          </h2>
          <p className="max-w-[36em]">
            You don&apos;t need to code. Checking a link or copying a figure
            from an official document helps too.
          </p>
        </div>
        <div className="flex w-full gap-2.5 md:w-auto md:gap-3">
          <Link
            href="/about#help"
            className="text-navy-ink flex min-h-[50px] flex-1 items-center justify-center bg-white px-[22px] font-semibold md:min-h-12 md:flex-none"
          >
            Pick a task
          </Link>
          <a
            href={DISCORD_URL}
            className="flex min-h-[50px] flex-1 items-center justify-center border-2 border-white px-[22px] font-semibold md:min-h-12 md:flex-none"
          >
            Join the Discord
          </a>
        </div>
        <p className="w-full pt-4 text-sm leading-relaxed">
          {credits.length > 1 ? 'Photos' : 'Photo'} from Wikimedia Commons,
          cropped:{' '}
          {credits.map((c, n) => (
            <span key={c.url}>
              {n ? '; ' : ''}
              <a href={c.url} className="underline underline-offset-2">
                {c.author}
              </a>
              ,{' '}
              <a href={c.licenceUrl} className="underline underline-offset-2">
                {c.licence}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
