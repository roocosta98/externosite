import { supabase } from './supabase';

export const cmsService = {
  // Fetch global site settings
  async getSiteContent(page) {
    const { data } = await supabase
      .from('site_content')
      .select('*')
      .eq('page', page);
    
    // Convert to a key-value object for easier use
    return data?.reduce((acc, curr) => {
      acc[curr.section] = acc[curr.section] || {};
      acc[curr.section][curr.key] = curr.content;
      return acc;
    }, {}) || {};
  },

  // News CRUD
  async getNews() {
    const { data } = await supabase
      .from('news')
      .select('*')
      .eq('is_published', true)
      .order('published_at', { ascending: false });
    return data || [];
  },

  async getNewsBySlug(slug) {
    const { data } = await supabase
      .from('news')
      .select('*')
      .eq('slug', slug)
      .single();
    return data;
  },

  // Landing Pages
  async getLandingPage(slug) {
    const { data } = await supabase
      .from('landing_pages')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single();
    return data;
  }
};
