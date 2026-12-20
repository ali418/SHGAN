# منظمة مجموعة المساعدة الذاتية – شجن | Self Help Group Organization (SHGAN)

الموقع الرسمي ثنائي اللغة (العربية **RTL** والإنجليزية **LTR**) وتطبيق الويب التقدمي (**PWA**) مع **لوحة تحكم إدارية متكاملة (Admin Dashboard)** لمنظمة مجموعة المساعدة الذاتية – شجن، مصمم وفق **دليل الهوية البصرية 2027** والملف التعريفي الرسمي للمنظمة.

---

## المعمارية والتقنيات المستخدمة (Full-Stack Tech Stack)

- **الواجهة الأمامية (Frontend):** React.js (Vite) + Tailwind CSS + **PWA** (`vite-plugin-pwa` مع Service Worker ودعم التثبيت على الهواتف والحواسيب) + دعم كامل للعربية (`RTL`) والإنجليزية (`LTR`).
- **الواجهة الخلفية (Backend):** Node.js + Express.js (RESTful APIs + JWT Authentication + Multer لرفع الصور).
- **قاعدة البيانات (Database & ORM):** PostgreSQL + **Sequelize** مع الاعتماد الكامل على ملفات الـ **Migrations** والـ **Seeders** (`sequelize-cli`).
- **الاستضافة والنشر (Deployment):** مُعد بالكامل للنشر على **Railway** (Frontend + Backend + PostgreSQL) عبر متغيرات البيئة.

---

## أبرز المميزات

1. **إطارات صور جاهزة وفارغة (Reserved Photo Frames):**
   - جميع مساحات الصور في الصفحة الرئيسية، وقصة التأسيس، والبرامج الاستراتيجية الستة، والمبادرات، ومعرض الصور، والأخبار مصممة كإطارات أنيقة فارغة وجاهزة لاستقبال الصور الميدانية فور توفرها.
   - فور رفع أي صورة من **لوحة التحكم (تبويب إطارات الصور)**، تظهر مباشرة في مكانها الصحيح بالموقع مع خيار توثيق **الموافقة المستنيرة وضوابط الحماية (Safeguarding)**.
2. **لوحة تحكم شاملة (`/admin`):**
   - إدارة إطارات الصور ورفعها أو تفريغها.
   - إدارة البرامج الاستراتيجية، والمبادرات (يلا نزرع، لَمّة، التعاونيات، اقتصاديات الرعاية)، والأخبار والقصص الميدانية.
   - تحديث إحصائيات الحضور الجغرافي (النيل الأزرق، الخرطوم، القضارف).
   - إدارة الشركاء، وإعدادات الهوية والتواصل، وصندوق الرسائل الواردة من نموذج التواصل.

---

## التشغيل المحلي (Local Development Setup)

### 1. المتطلبات الأساسية
- Node.js (v18 أو أحدث)
- PostgreSQL (v14 أو أحدث)

### 2. إعداد قاعدة البيانات والـ Backend
```bash
cd backend
cp .env.example .env
# عدّل بيانات PostgreSQL داخل backend/.env (DATABASE_URL أو DB_HOST/DB_NAME/DB_USER/DB_PASSWORD)
npm install

# تشغيل الـ Migrations لإنشاء جميع الجداول بشكل منظم
npm run db:migrate

# تعبئة البيانات الأولية (حساب المدير + المحتوى العربي والإنجليزي + إطارات الصور الفارغة)
npm run db:seed

# تشغيل الخادم
npm run dev
```

### 3. إعداد وتشغيل الواجهة الأمامية (Frontend PWA)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
- الموقع الرئيسي: `http://localhost:5173`
- لوحة التحكم: `http://localhost:5173/admin`
- بيانات الدخول الافتراضية (من ملف `.env` قبل التغيير):
  - البريد: `admin@shgan.org`
  - كلمة المرور: `SHGAN@2027Admin!` *(يُنصح بتغييرها فور النشر)*

---

## النشر على منصة Railway (Production Deployment)

يحتوي المشروع على ملفات `railway.json` جاهزة في كل من `backend/` و `frontend/`.

### الخطوة 1: إنشاء مشروع على Railway وإضافة PostgreSQL
1. أنشئ مشروعاً جديداً على [Railway](https://railway.app) واربط مستودع **GitHub** الخاص بالمشروع.
2. أضف خدمة قاعدة بيانات **PostgreSQL** داخل نفس المشروع.

### الخطوة 2: نشر خدمة الـ Backend (`backend/`)
1. أضف خدمة جديدة من نفس مستودع GitHub واضبط **Root Directory** على `/backend`.
2. أضف متغيرات البيئة (Environment Variables):
   - `NODE_ENV=production`
   - `DATABASE_URL=${{Postgres.DATABASE_URL}}`
   - `DB_SSL=true`
   - `JWT_SECRET=<مفتاح_سري_قوي_عشوائي>`
   - `ADMIN_EMAIL=admin@shgan.org`
   - `ADMIN_PASSWORD=<كلمة_مرور_قوية>`
   - `CORS_ORIGIN=https://<your-frontend-domain>.up.railway.app`
3. سيقوم Railway تلقائياً بتشغيل `npx sequelize-cli db:migrate && npm start` عند كل نشر (بفضل `backend/railway.json`).
4. لتعبئة البيانات الأولية أول مرة فقط على الإنتاج، شغّل عبر Railway CLI أو Shell:
   ```bash
   npx sequelize-cli db:seed:all
   ```
5. *(ملاحظة لحفظ الصور المرفوعة بشكل دائم على Railway)*: أضف **Railway Volume** واربطه بالمسار `/app/uploads` داخل خدمة الـ Backend.

### الخطوة 3: نشر خدمة الـ Frontend (`frontend/`)
1. أضف خدمة جديدة من نفس المستودع واضبط **Root Directory** على `/frontend`.
2. أضف متغير البيئة:
   - `VITE_API_BASE_URL=https://<your-backend-domain>.up.railway.app`
3. سيقوم Railway ببناء تطبيق React PWA تلقائياً وتشغيله عبر `npx serve -s dist -l $PORT`.

---

## أوامر Sequelize Migrations المفيدة

```bash
# داخل مجلد backend:
npm run db:migrate        # تطبيق جميع الـ Migrations الجديدة
npm run db:migrate:undo   # التراجع عن آخر Migration
npm run db:seed           # تشغيل الـ Seeders
```
