// src/main.ts
import './styles/reset.css';
import './styles/variables.css';
import './app-public'; // Импорт главного компонента

// Вставляем наш компонент в DOM
document.querySelector('#app')!.innerHTML = `<app-public></app-public>`;