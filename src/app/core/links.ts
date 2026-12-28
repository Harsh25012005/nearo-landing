import { Params } from '@angular/router';

/** The page's own menu. Each id is a section on the landing page. */
export const menu = [
  { label: 'The dial', id: 'dial' },
  { label: 'Put money in', id: 'put-in' },
  { label: 'Goals', id: 'goals' },
  { label: 'Story', id: 'story' },
  { label: 'Questions', id: 'questions' },
];

export const author = { name: 'harshvaghela.xyz', url: 'https://www.harshvaghela.xyz' };

const query: Params = {
  'node-id': '13-1407',
  'page-id': '5:4296',
  'starting-point-node-id': '13:1407',
  scaling: 'contain',
  'content-scaling': 'fixed',
  'hide-ui': '1',
  footer: 'false',
  'viewport-controls': 'false',
  theme: 'dark',
  'embed-host': 'harshvaghela',
};

/** The public Figma prototype. As an embed it opens without a Figma account. */
export const prototype = 'https://embed.figma.com/proto/w3933i3IM1o4nV0i6bUTl7/Nearo?' + new URLSearchParams(query);
