# 🏥 Clinic & Queue Management System (Fullstack)

A fullstack healthcare clinic and patient queue management application built with **React**, **Java 21 (Spring Boot)**, and **MySQL**. It streamlines doctor and patient registration, prevents appointment double-booking with automatic token generation, and tracks consultation billing.

## 🔗 Live Demo & Repositories
- **Live Application:** https://vercel.app
- **Frontend Repository (React + Vite):** https://github.com
- **Backend Repository (Spring Boot + MySQL):** https://github.com

> **Note:** The backend is hosted on Render's free tier and automatically sleeps after 15 minutes of inactivity. Please allow **~30–40 seconds** for the initial request to wake up the server.


## 📸 Application Screenshots

### 1. Doctors & Patients Dashboard
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/9c5fee69-ec30-46b9-b0fb-5ea6570ec104" />

### 2. Live Appointment Queue & Token Generation
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/ef03a373-1d29-48bf-94ec-a4ce19ae7956" />

---

## ✨ Key Features
- **Real-Time Summary Metrics:** Displays live counts for Registered Doctors, Total Patients, Waiting Queue, and Collected Revenue (NPR).
- **Doctors & Patients Registry:** Register doctors with departments and consultation fees (NPR), and maintain patient profiles (name, phone, age, gender).
- **Smart Appointment Booking & Queue:**
  - Automatically generates sequential **Token Numbers** (`#1`, `#2`, etc.) for queued patients.
  - **Double-Booking Prevention:** Validates doctor availability by date and time slot on the backend before confirming a booking.
  - One-click **Complete** status updates for active visits.
- **Billing & Invoices:** Tracks consultation fees (`INV-#`) with live `PENDING` / `PAID` payment status updates.

---

## 🛠️ Tech Stack
- **Frontend:** React (Vite), Context API (`ClinicContext`), Responsive Dark-Mode CSS3 (Deployed on **Vercel**)
- **Backend:** Java 21, Spring Boot 4, Spring Data JPA / Hibernate, RESTful APIs, Docker (Deployed on **Render**)
- **Database:** MySQL (Hosted on **Aiven Cloud**)

---

## 🔌 Core REST API Endpoints
- `GET / POST /api/doctors` — Fetch all doctors or register a new doctor
- `GET / POST /api/patients` — Fetch all patients or register a new patient
- `GET / POST /api/appointments` — View queue or book a new appointment with slot validation
- `PUT /api/appointments/{id}/status` — Mark an appointment visit as `COMPLETED`
- `GET /api/invoices` & `PUT /api/invoices/{id}/pay` — View invoices and mark payments as `PAID`
