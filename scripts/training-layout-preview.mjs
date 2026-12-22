/** Build a local catalog from the starter fixture, without changing the CMS snapshot. */
import { readFileSync } from 'node:fs';
import { writePreviewSnapshot } from './template-preview-content.mjs';

export function writeTrainingLayouts(write) {
  const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
  const catalog = read('../snapshot/layout-catalog.json').data.sections;
  const layouts = read('../templates/training-education/layouts.json');
  const files = {};
  writePreviewSnapshot((file, value) => { files[file] = value; });
  const routes = files['routes.json'].en;
  const home = files[routes['/'].sections].data;
  const example = {
    ...home[1], shortDesc: 'Choose a workshop and build a portfolio with feedback from your instructor.',
    subMenu: [
      { title: 'Design foundations', subTitle: 'Workshop', shortDesc: 'Explore contrast, type and visual hierarchy.' },
      { title: 'Prototype studio', subTitle: 'Lab', shortDesc: 'Test an idea with classmates and refine your design.' },
      { title: 'Portfolio review', subTitle: 'Mentoring', shortDesc: 'Present your work and plan your next project.' },
    ],
  };
  const art = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
    <rect width="640" height="400" fill="#17534A"/><circle cx="470" cy="106" r="172" fill="#56817B"/>
    <path d="M110 100Q210 70 320 142Q430 70 530 100V320Q420 290 320 352Q220 290 110 320Z" fill="#fff4dd"/>
    <path d="M320 142V352M153 155L270 174M153 202L270 221M369 174L483 155M369 221L483 202" stroke="#BD895A" stroke-width="12"/>
  </svg>`);
  const links = [];
  let id = 100;
  const used = new Set();
  for (const [type, group] of Object.entries(catalog)) {
    if (type === 'footers') continue;
    const page = id++;
    const path = '/' + type;
    const title = type.replaceAll('_', ' ');
    const file = 'en/page/' + page + '.json';
    const sections = 'en/page/sections/' + page + '.json';
    routes[path] = { kind: 'page', id: page, file, sections };
    files[file] = { data: { title } };
    links.push({ id: page, title, linkGroups: [{ linkTitle: title, linkUrl: path }] });
    files[sections] = { data: Object.keys(group).map((layoutName, index) => {
      const key = layoutName.toLowerCase();
      if (!Object.hasOwn(layouts, key)) throw new Error('Unmapped section ' + layoutName);
      used.add(key);
      const count = [3, 1, 2, 4, 6, 9][index % 6];
      const formGroup = type === 'form' ? key : undefined;
      if (formGroup) files['en/settings/form/' + key + '.json'] = { data: {
        form: { uid: key }, settings: { submitLabel: 'Preview only' },
        fields: [{ name: 'name', label: 'Name' }, { name: 'email', type: 'email', label: 'Email' }],
      } };
      return {
        formGroup, featureImage: index % 4 === 3 && type !== 'form' ? undefined : art,
        id: id++, subsectionType: type, layoutName, title: layoutName, subTitle: layouts[key],
        shortDesc: example.shortDesc, textGroups: [{ title: 'Format', value: 'Small groups' }],
        linkGroups: [{ linkTitle: 'All layouts', linkUrl: '/' }],
        subMenu: formGroup ? [] : Array.from({ length: count }, (_, n) => ({
          ...example.subMenu[n % example.subMenu.length], id: id++, featureImage: n % 2 ? undefined : art,
        })),
      };
    }) };
  }
  home.splice(0, home.length, { ...example, title: 'Training layout catalog', subMenu: links });
  for (const [name, value] of Object.entries(files)) write(name, value);
  console.log('Previewing ' + used.size + ' layouts across ' + links.length + ' section types.');
}
