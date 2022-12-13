import HomeComponent from '../components/backend/HomeComponent.vue';
import CategoryComponent from '../components/backend/category/IndexComponent.vue';
import CategoryCreateComponent from '../components/backend/category/CreateComponent.vue';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export const routes = [
    { path: '/home', component: HomeComponent },
    { path: '/categories', component: CategoryComponent },
    { path: '/categories/create', component: CategoryCreateComponent }
];
