# Menedj-Link - Loyihalar boshqaruvi

## Loyihaning tavsifi

Menedj-Link — loyihalar, vazifalar va ish holatlarini bir joyda boshqarishga mo‘ljallangan responsive frontend ilova. Foydalanuvchi loyihalar ro‘yxatini ko‘radi, yangi loyiha qo‘shadi, vazifalarni holatlar bo‘yicha kuzatadi va jarayonni statistikada ko‘radi.

## Maqsad

React, TypeScript, routing, state management, forma validatsiyasi, localStorage, komponentlarga bo‘lish va test yozish ko‘nikmalarini rivojlantirish.

## Imkoniyatlar

- Loyihalarni qo‘shish, tahrirlash va o‘chirish
- Qidiruv va holat bo‘yicha filtr
- Vazifalarni "Rejalashtirilgan", "Jarayonda", "Tugallangan" holatlariga ajratish
- Drag-and-drop yoki button orqali vazifani ko‘chirish
- Loyihaning alohida tafsilot sahifasi
- Ma’lumotlarni localStorage’da saqlash
- Light/Dark rejim
- Loading, bo‘sh holat va 404 sahifalari
- Responsive mobil va desktop dizayn

## Sahifalar

- `/` — dashboard
- `/projects` — loyihalar ro‘yxati
- `/projects/new` — yangi loyiha
- `/projects/:id` — tafsilot
- `/projects/:id/edit` — tahrirlash
- `*` — 404 sahifasi

## Data modellari

```ts
interface Project {
  id: string;
  title: string;
  description: string;
  status: "planned" | "in-progress" | "completed";
  dueDate: string;
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  status: "todo" | "in-progress" | "done";
}
```

## Ish rejasi

1. Vite orqali React + TypeScript loyihasi yarating.
2. Header, Sidebar, Card, Form, Modal va EmptyState komponentlarini yarating.
3. Loyihalarni CRUD yo‘li bilan boshqaring.
4. React Router orqali sahifalarni bog‘lang.
5. Qidiruv va filtr qo‘shing.
6. Ma’lumotlarni localStorage’da saqlang.
7. Vazifalarni holatlar orasida ko‘chiring.
8. Dark/light rejimni qo‘shing.
9. Validatsiya, loading, bo‘sh holat va testlar yozing.
10. Build qilib Netlify yoki Vercel’ga deploy qiling.

## Kutubxonalar

- React + TypeScript
- Vite
- React Router DOM
- Zustand yoki Context API
- React Hook Form
- Zod
- dnd-kit
- Tailwind CSS yoki Material UI
- Vitest va React Testing Library
- ESLint va Prettier

```bash
npm create vite@latest . -- --template react-ts
npm install react-router-dom zustand react-hook-form zod @dnd-kit/core @dnd-kit/sortable
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom eslint prettier
```

## Tugallash mezonlari

- [ ] CRUD ishlaydi
- [ ] Kamida 4 ta sahifa mavjud
- [ ] Filtr va qidiruv ishlaydi
- [ ] localStorage ishlaydi
- [ ] Forma validatsiyasi bor
- [ ] Mobil dizayn mavjud
- [ ] Kamida 5 ta test bor
- [ ] Build va deploy muvaffaqiyatli
