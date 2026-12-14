import { createClient } from '@supabase/supabase-js';

export type Project = {
  slug: string;
  name: string;
  started: string | null;
  summary: string;
  built_with: string | null;
  tech: string | null;
  live_url: string | null;
  repo_url: string | null;
  category: string | null;
  embeddable: boolean;
  status: string | null;
};

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

const columns =
  'slug, name, started, summary, built_with, tech, live_url, repo_url, category, embeddable, status';

/** Published projects, oldest first. Row-level security only returns rows marked show_on_site. */
export async function getProjects(): Promise<Project[]> {
  if (!supabase) throw new Error('Supabase env vars are not set');
  const { data, error } = await supabase
    .from('site_projects')
    .select(columns)
    .order('started', { ascending: true, nullsFirst: false });
  if (error) throw error;
  return data ?? [];
}

export async function getProject(slug: string): Promise<Project | null> {
  if (!supabase) throw new Error('Supabase env vars are not set');
  const { data, error } = await supabase
    .from('site_projects')
    .select(columns)
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export function formatStarted(date: string | null): string {
  if (!date) return '';
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function hostOf(link: string): string {
  return new URL(link).host.replace(/^www\./, '');
}
