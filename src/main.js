// SCSS fayllarni import qilish
import '@/assets/styles/settings/common.scss';
import '@/assets/styles/settings/fonts.scss';
import '@/assets/styles/main.scss'

// Componentlar uchun SCSS
import '@/components/Catalog/Catalog.scss';
import '@/components/InfoBox/InfoBox.scss';
import '@/components/MAT/Mat.scss';
import '@/components/Navbar/Navbar.scss';
import '@/components/Search/Search.scss';
import '@/components/Top/Top.scss';
import '@/components/Upcoming/Upcoming.scss';

// Vue va asosiy kutubxonalarni import qilish
import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router/index.js';
import VueLazyload from 'vue-lazyload';

const app = createApp(App);

// Lazyload uchun error va loading rasmi
import errorImg from '@/assets/images/nofoto.jpg';
app.use(VueLazyload, {
    loading: errorImg,
    error: errorImg
});

// Pinia va router ulash
app.use(createPinia());
app.use(router);

// Global komponentlarni ro'yxatdan o'tkazish
import BtnMore from '@/components/UI/BtnMore.vue';
import Loader from '@/components/UI/Loader.vue';
import Actors from "@/components/UI/Actors.vue";
import Trailer from "@/components/UI/Trailer.vue";

app.component('BtnMoreName', BtnMore);
app.component('loader', Loader);
app.component('Actors', Actors);
app.component('Trailer', Trailer);

// Vue ilovasini #app id bilan mount qilish
app.mount('#app');
