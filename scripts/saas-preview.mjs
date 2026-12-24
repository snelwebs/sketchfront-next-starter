import { collection } from './template-preview-content.mjs';

/** Fictional product and articles, available only in the local SaaS preview. */
export function writeSaasPreview(write) {
  const routes = {};
  const data = (file, value) => (write(file, { data: value }), file);
  const link = (linkTitle, linkUrl) => ({ linkTitle, linkUrl });
  const libraries = [
    ['docs', 'Documentation', ['Getting started', 'Workflows', 'Workspace'], [
      [0, 'Create a project', 'Choose a workspace and start with a blank workflow.', 'Open Projects and select New project. Give the project a short name and select the workspace that should own it.'],
      [0, 'Connect a source', 'Bring a sample event into the editor.', 'Open Sources, select Sample events and choose Use sample. Expand the first event to inspect its fields.'],
      [1, 'Route events', 'Send each incoming event to the right destination.', 'Add a route after the source. Pick a field, enter the value to match and connect the matching output to a destination.'],
      [1, 'Inspect a run', 'Trace inputs and outputs across each step.', 'Select a timestamp in Runs. Choose a step to compare the original event with its output.'],
      [2, 'Invite teammates', 'Give collaborators access to a project.', 'Open Workspace settings and select Members. Enter the email address, review the project role and select Invite.'],
    ]],
    ['tutorials', 'Tutorials', ['Essentials', 'Automation'], [
      [0, 'Build your first workflow', 'Take a sample event from source to destination.', 'Create a project and add Sample events as your source. Connect the source to a Preview step and select Run once.'],
      [1, 'Filter incoming events', 'Keep only the events that match your rule.', 'Insert a Filter step before Preview. Set the event type to signup and run the sample again.'],
      [1, 'Create a daily digest', 'Combine individual updates into one scheduled report.', 'Connect a Schedule trigger to a Summary step. Select Daily, choose your time zone and preview the report.'],
    ]],
    ['reference', 'Reference', ['Events', 'Runs'], [
      [0, 'Event format', 'Fields available on an incoming event.', 'Every sample has an id, a type and a payload. Inspect the payload before choosing a field for your route.'],
      [1, 'Run states', 'Understand what each status means.', 'Queued runs are waiting for a worker. Active runs are processing steps. Completed runs have finished all scheduled steps.'],
    ]],
  ];
  const navigation = [{ id: 1, title: 'Home', type: 'page' }];
  libraries.forEach(([slug, title, topics, rows], index) => {
    const id = (index + 1) * 100;
    const categories = topics.map((title, n) => ({ title, id: id + n + 1, slug: title.toLowerCase().replaceAll(' ', '-') }));
    const entries = rows.map(([topic, title, shortDesc, body], n) => ({
      id: id + 20 + n, title, slug: title.toLowerCase().replaceAll(' ', '-'), shortDesc,
      catId: categories[topic].id, catTitle: topics[topic],
      fullDesc: '<p>' + shortDesc + '</p><h2>' + topics[topic] + '</h2><p>' + body + '</p>' +
        (index === 2 ? '<pre><code>' + JSON.stringify(n ? { status: 'completed' } : { id: 'evt_01', type: 'signup', payload: {} }, null, 2) + '</code></pre>' : ''),
      linkGroups: [link(index === 0 ? 'Browse tutorials' : 'Read the docs', index === 0 ? '/tutorials' : '/docs')],
    }));
    collection(routes, data, slug, id, title, 'docsStyle' + (index + 1), entries, categories);
    navigation.push({ id, title, type: 'collection' });
  });
  const sections = [
    { id: 1, subsectionType: 'headers', layoutName: 'HeaderStyle3', subTitle: 'Relaykit / Developer hub',
      title: 'Build your first workflow.',
      shortDesc: 'Connect a source, route events and inspect your first run. Start with a guide or jump straight into the reference.',
      linkGroups: [link('Read the docs', '/docs'), link('Explore tutorials', '/tutorials')] },
    { id: 2, subsectionType: 'features_or_services', layoutName: 'FeaturesStyle22', title: 'Where to start',
      subMenu: libraries.map(([slug, title, , rows], n) => ({
        id: 10 + n, subTitle: title, title: rows[0][1], shortDesc: rows[0][2],
        linkGroups: [link('Open article', '/' + slug + '/' + rows[0][1].toLowerCase().replaceAll(' ', '-'))],
      })) },
  ];
  routes['/'] = { kind: 'page', id: 1, file: data('en/page/1.json', { title: 'Home' }), sections: data('en/page/sections/1.json', sections) };
  write('manifest.json', { format: 'sketchfront-api-snapshot', version: 1, defaultLanguage: 'en', languages: [{ code: 'en', name: 'English', isDefault: true }] });
  write('routes.json', { en: routes });
  data('en/settings.json', { siteName: 'Relaykit', allowIndexing: false,
    colorScheme: { primary: '#5140d6', secondary: '#11756a', accent: '#8275ff', neutralGray: '#64748b', baseBackground: 'light' } });
  data('en/navigation.json', navigation.map(item => ({ ...item, showInNavigation: 'yes' })));
}
