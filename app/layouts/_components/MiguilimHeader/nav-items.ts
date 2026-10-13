import type { NavItem } from "~/layouts/_components/MiguilimHeader/types";

export const navItems: NavItem[] = [
  {
    type: 'menu',
    key: 'browse',
    items: [
      {
        type: 'link',
        key: 'communities_and_collections',
        to: '/communities-and-collections',
      },
      { type: 'separator' },
      { type: 'header', key: 'browse_items_by' },
      {
        type: 'link',
        key: 'knowledge_areas',
        to: { path: '/browse', query: { type: 'cnpq' } },
      },
      {
        type: 'link',
        key: 'research_data_availability_requirement',
        to: { path: '/browse', query: { type: 'researchdata' } },
      },
      {
        type: 'link',
        key: 'peer_review_externality',
        to: { path: '/browse', query: { type: 'peerreviewexternality' } },
      },
      {
        type: 'link',
        key: 'publishing_institution',
        to: { path: '/browse', query: { type: 'name' } },
      },
      {
        type: 'link',
        key: 'creative_commons_license',
        to: { path: '/browse', query: { type: 'commons' } },
      },
      {
        type: 'link',
        key: 'peer_review_mode',
        to: { path: '/browse', query: { type: 'peerreview' } },
      },
      {
        type: 'link',
        key: 'publication_mode',
        to: { path: '/browse', query: { type: 'modalityofpublication' } },
      },
      {
        type: 'link',
        key: 'access_type',
        to: { path: '/browse', query: { type: 'access' } },
      },
    ],
  },
  {
    type: 'menu',
    key: 'about_miguilim',
    items: [
      { type: 'link', key: 'miguilim', to: '/about' },
      { type: 'separator' },
      {
        type: 'link',
        key: 'related_bibliography',
        to: '/about/related-bibliography',
      },
      {
        type: 'link',
        key: 'registration_criteria',
        to: '/about/registration-criteria',
      },
      {
        type: 'link',
        key: 'login_creation',
        to: '/about/login-creation',
      },
      {
        type: 'link',
        key: 'how_to_register',
        to: '/about/how-to-register',
      },
      {
        type: 'link',
        key: 'how_to_update_registration',
        to: '/about/how-to-update-registration',
      },
      {
        type: 'link',
        key: 'useful_documents',
        to: '/about/documents',
      },
      {
        type: 'link',
        key: 'action_history',
        to: '/documents/action-history.pdf',
      },
      {
        type: 'link',
        key: 'terms_of_use',
        to: '/about/terms-of-use',
      },
      {
        type: 'link',
        key: 'logos',
        to: '/about/logos',
      },
      {
        type: 'link',
        key: 'metadata_standards',
        to: '/about/metadata-standards',
      },
      {
        type: 'link',
        key: 'diadorim_partnership',
        to: '/about/diadorim-partnership',
      },
    ],
  },
  {
    type: 'link',
    key: 'frequently_asked_questions',
    to: '/frequently-asked-questions',
  },
  {
    type: 'link',
    key: 'indicators',
    to: '/indicators',
  },
  {
    type: 'link',
    key: 'contact',
    to: '/contact',
  },
];
