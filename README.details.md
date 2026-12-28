# نادي رعاية المتقاعدين وكبار السن — ليبيا

تصور أولي لموقع عربي RTL لشركة/نادي يقدم خدمات للمتقاعدين وكبار السن في ليبيا.

## Stack

- Frontend: React + TypeScript + Vite + Tailwind CSS
- Backend: Express.js + TypeScript
- Database: PostgreSQL
- Validation: Zod
- Security basics: Helmet, CORS, rate limiting, request size limits
- Containerization: Docker + Docker Compose

## ما تم تنفيذه

- واجهة عربية RTL متجاوبة ومناسبة للموبايل.
- Hero باستخدام صور المقر التي زود بها المستخدم المشروع.
- أقسام: من نحن، الخدمات، النادي، كيف تعمل الخدمة، التسجيل.
- نموذج تسجيل يحتوي: الاسم، العمر، مكان السكن، رقم الهاتف، اسم المصرف، الجنسية، ملاحظات.
- تحقق من البيانات في الواجهة والخادم.
- تخزين الطلبات في PostgreSQL.
- API إداري بسيط لعرض الطلبات وتغيير حالتها باستخدام Admin API Key.
- Health و readiness endpoints.
- Docker Compose لتشغيل PostgreSQL + API + Frontend.

## تشغيل سريع عبر Docker

```bash
docker compose up --build
```

ثم افتح:

- الموقع: http://localhost:8080
- API health: http://localhost:4000/health

> غيّر `ADMIN_API_KEY` وكلمة مرور PostgreSQL قبل أي نشر حقيقي.

## تشغيل يدوي

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run dev
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## API

### POST `/api/memberships`

```json
{
  "fullName": "محمد علي السنوسي",
  "age": 67,
  "residence": "طرابلس",
  "phone": "0910000000",
  "bankName": "مصرف الجمهورية",
  "nationality": "ليبي",
  "notes": "مهتم بالنادي والرحلات",
  "consent": true
}
```

### GET `/api/admin/memberships`

Header:

```text
x-admin-api-key: <ADMIN_API_KEY>
```

### PATCH `/api/admin/memberships/:id/status`

```json
{ "status": "CONTACTED" }
```

القيم المتاحة للحالة: `NEW`, `CONTACTED`, `ACCEPTED`, `CLOSED`.

## ملاحظات قبل الإطلاق

1. استبدل الاسم والشعار وأرقام الهاتف والعنوان بالقيم النهائية.
2. اربط نموذج الخصوصية بسياسة خصوصية منشورة.
3. لا تجمع بيانات صحية حساسة في النموذج العام دون أساس قانوني وإجراءات حماية مناسبة.
4. الخدمات الطبية، توريد الأدوية، الاستيراد، النقل الطبي أو أي نشاط منظم يجب عرضه وتشغيله فقط وفق التراخيص والموافقات المطلوبة فعليًا.
5. الـ Admin API Key مناسب للنموذج الأولي فقط؛ في الإنتاج استبدله بتسجيل دخول إداري وصلاحيات RBAC.
6. أضف نسخًا احتياطية مشفرة، TLS، مراقبة، وسياسة احتفاظ بالبيانات قبل الاستخدام الفعلي.

## الصور

الصور داخل `frontend/public/images/` هي الصور التي زود بها المستخدم هذا المشروع، ويجب التأكد من امتلاك حق استخدامها للنشر التجاري.
