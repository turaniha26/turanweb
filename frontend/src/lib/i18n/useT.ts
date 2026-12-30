// The translation function: useT() gives the texts of common.json, useT('team') those of team.json, in the language of the address, so a page never mixes two languages.
import type { Namespace } from 'i18next';
import { useTranslation } from 'react-i18next';
import { useLang } from '../../app/paths';

export function useT<const N extends Extract<Namespace, string> = 'common'>(page?: N) {
  return useTranslation<N>(page ?? ('common' as N), { lng: useLang() }).t;
}
