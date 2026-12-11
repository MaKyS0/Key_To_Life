import { cacheLife } from 'next/cache';
import { getScheduleData } from './data';

/** Schedule for the page shell: fetched at build, refreshed in the background about once a minute. */
export async function loadScheduleData() {
  'use cache';
  cacheLife('minutes');
  return getScheduleData();
}
