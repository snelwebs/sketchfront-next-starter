export function collection(routes, data, slug, id, title, layout, entries, categories = []) {
  const address = `/${slug}`;
  const root = { id, title, templateLayoutName: layout, subCategories: categories };
  routes[address] = {
    kind: 'collection', id,
    file: data(`en/collections/${id}.json`, root),
    entries: data(`en/collections/${id}-entries.json`, { results: entries }),
  };
  for (const { id: categoryId, slug: categorySlug, ...category } of categories) {
    routes[`${address}/${categorySlug}`] = {
      kind: 'category', id: categoryId,
      file: data(`en/collections/${categoryId}.json`, { id: categoryId, ...category, rootModule: root }),
      entries: data(`en/collections/${categoryId}-entries.json`, { results: entries.filter((entry) => entry.catId === categoryId) }),
    };
  }
  for (const { slug: entrySlug, ...entry } of entries) {
    routes[`${address}/${entrySlug}`] = {
      kind: 'entry', id: entry.id, collection: id,
      file: data(`en/collections/entry/${entry.id}.json`, entry),
    };
  }
}

/** Fictional snapshot-shaped content shared by all preview designs. */
export function writePreviewSnapshot(write) {
  const routes = {};
  const data = (file, value) => (write(file, { data: value }), file);
  const links = (linkTitle, linkUrl) => [{ linkTitle, linkUrl }];
  const sections = [
    {
      id: 1, subsectionType: 'headers', layoutName: 'HeaderStyle1',
      subTitle: 'Alder & Field', title: 'See where your business can go.',
      shortDesc: 'Accounting, strategy, and financial planning for the decisions that shape your next chapter.',
      linkGroups: [...links('Explore services', '/services'), ...links('Read insights', '/insights')],
      textGroups: [{ title: 'Working with', value: 'Founders and independent businesses' }],
    },
    {
      id: 2, subsectionType: 'features_or_services', layoutName: 'FeaturesStyle20',
      title: 'Support for your next decision',
      shortDesc: 'Choose the support that fits your business today.',
      subMenu: [
        { id: 11, title: 'Accounting', subTitle: 'Know your numbers', shortDesc: 'Build a reliable picture of cash, costs, and reporting.', linkGroups: links('Explore accounting', '/services/accounting') },
        { id: 12, title: 'Consulting', subTitle: 'Choose your priorities', shortDesc: 'Turn operational questions into a practical plan.', linkGroups: links('Explore consulting', '/services/consulting') },
        { id: 13, title: 'Financial advisory', subTitle: 'Plan for change', shortDesc: 'Compare options for the milestones ahead.', linkGroups: links('Explore advisory', '/services/financial-advisory') },
      ],
    },
    {
      id: 3, subsectionType: 'cta', layoutName: 'CTAStyle4',
      title: 'Start with the questions on your desk',
      shortDesc: 'Get to know our approach to long-term client work.',
      linkGroups: links('About Alder & Field', '/about'),
    },
  ];

  routes['/'] = { kind: 'page', id: 1, file: data('en/page/1.json', { title: 'Home' }), sections: data('en/page/sections/1.json', sections) };
  routes['/about'] = {
    kind: 'page', id: 2,
    file: data('en/page/2.json', {
      title: 'About the practice', subTitle: 'Alder & Field',
      shortDesc: 'A professional services practice for independent businesses.',
      fullDesc: '<p>We start with a conversation about the information you have and the decisions you need to make. Then we agree on the work, the timing, and the people who need to be involved.</p>',
    }),
  };

  collection(routes, data, 'services', 10, 'Services', 'servicesStyle1', sections[1].subMenu.map((item, index) => ({
    ...item, linkGroups: links('About our approach', '/about'),
    slug: ['accounting', 'consulting', 'financial-advisory'][index],
    fullDesc: `<p>${item.shortDesc} We start by agreeing on what you want to understand and which decisions are coming up.</p>`,
    customFields: [{ name: 'format', label: 'Format', value: 'Remote or in person' }],
  })));
  collection(routes, data, 'insights', 20, 'Insights', 'blogStyle1', [{
    id: 21, slug: 'monthly-review', catId: 22, catTitle: 'Practice notes',
    title: 'What to bring to a monthly review', subTitle: 'Practice notes',
    shortDesc: 'Start with the decisions that need your attention this month.',
    fullDesc: '<p>Bring your recent reports, a list of upcoming decisions, and the questions you want to answer before your next review.</p>',
  }], [{ id: 22, slug: 'practice-notes', title: 'Practice notes' }, { id: 23, slug: 'guides', title: 'Guides' }]);

  write('manifest.json', { format: 'sketchfront-api-snapshot', version: 1, defaultLanguage: 'en', languages: [{ code: 'en', name: 'English', isDefault: true }] });
  write('routes.json', { en: routes });
  data('en/settings.json', {
    siteName: 'Alder & Field', allowIndexing: false,
    colorScheme: { primary: '#17534A', secondary: '#56817B', accent: '#BD895A', neutralGray: '#64748B', baseBackground: 'light' },
  });
  data('en/navigation.json', [
    { id: 1, title: 'Home', type: 'page' },
    { id: 10, title: 'Services', type: 'collection' },
    { id: 20, title: 'Insights', type: 'collection' },
    { id: 2, title: 'About', type: 'page' },
  ].map((item) => ({ ...item, showInNavigation: 'yes' })));
}
