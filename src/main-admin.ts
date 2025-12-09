// Админ-панель для управления структурой сайта
import './styles/reset.css';
import './styles/variables.css';
import './pages/admin/admin-dashboard';

document.querySelector('#app')!.innerHTML = '<admin-dashboard></admin-dashboard>';
