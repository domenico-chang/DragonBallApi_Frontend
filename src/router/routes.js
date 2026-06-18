const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../pages/IndexPage.vue'),
      },
      {
        path: 'characters',
        name: 'characters',
        component: () => import('../pages/CharactersPage.vue'),
      },
      {
        path: 'characters/:id',
        name: 'character-detail',
        component: () => import('../pages/CharacterDetailPage.vue'),
        props: true,
      },
      {
        path: 'planets',
        name: 'planets',
        component: () => import('../pages/PlanetsPage.vue'),
      },
      {
        path: 'planets/:id',
        name: 'planet-detail',
        component: () => import('../pages/PlanetDetailPage.vue'),
        props: true,
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('../pages/ErrorNotFound.vue'),
  },
]

export default routes
