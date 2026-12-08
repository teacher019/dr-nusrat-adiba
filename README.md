# Dr. Nusrat Adiba – Dermatology Clinic

A modern dermatology clinic website built with React and Django REST Framework.

## Project Overview

This project aims to provide an informative and user-friendly website for Dr. Nusrat Adiba's Dermatology Clinic.

Visitors can explore doctor information, dermatology services, skin care tips, educational articles, frequently asked questions, and submit appointment requests or contact messages.
## Website Preview

![Dr. Nusrat Adiba Dermatology Clinic Homepage](screenshots/homepage.png)
## Features

### Website
- Responsive homepage design
- Doctor profile and professional information
- Qualifications, training, and achievements
- Dermatology services
- Skin care tips and educational articles
- Frequently Asked Questions (FAQ)
- Appointment request form
- Contact form and clinic information
- English-first interface with a Bangla/English language switcher

### Backend & Administration
- Django REST Framework APIs
- Appointment request management
- Contact message management
- Django Admin dashboard for content and data management
- PostgreSQL database integration
- Anonymous API request throttling

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite |
| UI & Styling | Bootstrap 5, Custom CSS |
| Backend | Python, Django |
| API | Django REST Framework |
| Database | PostgreSQL |
| Version Control | Git & GitHub |

## Project Structure

```text
dr-nusrat-adiba/
│
├── backend/
│   ├── apps/
│   │   ├── appointments/
│   │   ├── contact/
│   │   ├── content/
│   │   └── core/
│   ├── config/
│   └── manage.py
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── assets/
│       └── components/
│
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following tools:

- Python
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/teacher019/dr-nusrat-adiba.git
cd dr-nusrat-adiba
```

### 2. Backend Setup

Create and activate a Python virtual environment:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
cd backend
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a template.

Configure the Django secret key, database name, database user, password, host, and port.

Create the PostgreSQL database and configure the credentials before running migrations.

### 4. Run Database Migrations

From the `backend` directory:

```powershell
python manage.py migrate
```

Create an administrator account:

```powershell
python manage.py createsuperuser
```

Start the Django development server:

```powershell
python manage.py runserver
```

Backend API:

`http://127.0.0.1:8000/api/`

Django Admin:

`http://127.0.0.1:8000/admin/`

### 5. Frontend Setup

Open a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite in the terminal.

## API Endpoints

| Endpoint | Purpose |
|---|---|
| `/api/doctor/` | Doctor profile |
| `/api/clinic/` | Clinic information |
| `/api/settings/` | Website settings |
| `/api/homepage/` | Homepage content |
| `/api/services/` | Dermatology services |
| `/api/skin-care-tips/` | Skin care tips |
| `/api/articles/` | Educational articles |
| `/api/faqs/` | Frequently Asked Questions |
| `/api/appointments/` | Appointment requests |
| `/api/contact/` | Contact messages |

## Project Status

**Status: In Development**

Completed:
- Initial Django and React project setup
- PostgreSQL integration
- Doctor profile and homepage content APIs
- Responsive website sections
- Appointment request API and frontend form
- Contact message API and frontend form
- Django Admin content management
- Basic language switcher

Planned:
- React-based custom admin dashboard
- Complete Bangla and English content
- Additional content and UI improvements
- Production deployment with a custom domain and HTTPS
- Production database and secure media storage

## Important Notes

- Some website content and images are demo placeholders and must be verified or replaced before publication.
- Never commit `.env` files, passwords, secret keys, or other sensitive credentials.
- The current configuration is intended for local development, not direct production deployment.

## Author

Project repository: [teacher019/dr-nusrat-adiba](https://github.com/teacher019/dr-nusrat-adiba)

---

*This project is actively under development.*