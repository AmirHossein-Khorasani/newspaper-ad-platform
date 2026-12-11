# 📰 Newspaper Classified Ads Platform (سامانه ثبت آگهی روزنامه)

<div align="center">

![Python](https://img.shields.io/badge/Python-3.10%2B-blue?style=for-the-badge&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-4.x-green?style=for-the-badge&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/DRF-REST_Framework-red?style=for-the-badge&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

یک سامانه فول‌استک مدرن برای مدیریت و ثبت آگهی‌های روزنامه‌ای و دسته‌بندی‌شده.

</div>

---

## 🚀 درباره پروژه

این پروژه یک پلتفرم وب‌محور است که فرآیند ثبت، بررسی، دسته‌بندی و انتشار آگهی‌های روزنامه‌ (مانند نیازمندی‌ها، استخدام، خرید و فروش، املاک و...) را به صورت دیجیتال و سریع مکانیزه می‌کند. این سیستم شامل پنل کاربری برای ثبت آگهی و پنل مدیریت برای تأیید یا رد آگهی‌هاست.

---

## 🛠 تکنولوژی‌های استفاده‌شده

### **بک‌اند (Backend):**

- **Python & Django** (فریم‌ورک قدرتمند وب)
- **Django REST Framework (DRF)** (برای پیاده‌سازی APIهای استاندارد RESTful)
- **SQLite / PostgreSQL** (پایگاه داده)

### **فرانت‌اند (Frontend):**

- **React.js** (با Vite)
- **Tailwind CSS** (برای طراحی و استایل‌دهی ریسپانسیو)
- **Axios** (برای ارتباط با API)

---

## 📂 ساختار پروژه

```text
newspaper-ad-platform/
├── backend/          # کدهای جنگو و DRF (APIها)
├── frontend/         # کدهای فرانت‌اند (React)
├── .gitignore        # فایل‌های نادیده گرفته شده در گیت
└── README.md         # مستندات پروژه
```

🚀 Installation & Setup Guide

1. Clone the Repository
   bash
   git clone https://github.com/YOUR_USERNAME/newspaper-ad-platform.git
   cd newspaper-ad-platform
2. Backend Setup (Django & DRF)
   Navigate to the backend directory:
   bash
   cd backend

Create a virtual environment:
bash
python -m venv venv

Activate the virtual environment:
Windows:
bash
venv\Scripts\activate

macOS / Linux:
bash
source venv/bin/activate

Install backend dependencies:
bash
pip install -r requirements.txt

Apply database migrations:
bash
python manage.py migrate

(Optional) Create a superuser for admin panel access:
bash
python manage.py createsuperuser

Run the development server:
bash
python manage.py runserver

The backend API will be available at http://127.0.0.1:8000/.

3. Frontend Setup
   Open a new terminal and navigate to the frontend directory:
   bash
   cd frontend

Install client dependencies:
bash
npm install

Start the frontend development server:
bash
npm run dev

The application will typically be accessible at http://localhost:5173/.

✨ Features
[x] Secure user authentication (Sign up, Login, Token-based Auth)
[x] Ad submission form with dynamic categories and pricing
[x] User dashboard to track ad review and publication status
[x] Administrative control panel to approve, reject, or archive ads
[x] Responsive layout optimized for desktop and mobile devices
👤 Author
Developed with ❤️ by Amirhossein
