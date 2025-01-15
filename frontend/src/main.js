import { createApp } from 'vue';
import './style.css';
import './assets/styles/components.css';
import App from './App.vue';
import { pinia } from './store';
import router from './router';
import './plugins/chartjs';

const app = createApp(App);

app.use(pinia);
app.use(router);

app.mount('#app');
