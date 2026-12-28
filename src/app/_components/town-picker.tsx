'use client';

import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import type { Lgu } from '@/lib/data';

// Without JavaScript the form still works: it opens the list of all cities and towns.
export function TownPicker({ towns }: { towns: Pick<Lgu, 'id' | 'name'>[] }) {
  const router = useRouter();

  function go(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = new FormData(event.currentTarget).get('town');
    if (id) router.push(`/lgus/${id}`);
  }

  return (
    <form action="/lgus" onSubmit={go}>
      <label htmlFor="town" className="text-ink-2 mb-1.5 block text-base">
        Contact details, website and emergency numbers
      </label>
      <div className="flex gap-2">
        <select
          id="town"
          name="town"
          className="border-ink text-ink h-[54px] min-w-0 flex-1 border-2 bg-white px-3 text-[1.0625rem] font-semibold"
        >
          {towns.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-navy hover:bg-navy-2 active:bg-navy-2 px-[22px] font-semibold text-white"
        >
          Open town page
        </button>
      </div>
    </form>
  );
}
