# Vikash Portfolio - Python Flask Contact Backend

Free email notification backend service powered by Python standard libraries (`smtplib` + `email.mime`) and Flask.

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Email (100% Free with Gmail)
1. Go to your [Google Account Security](https://myaccount.google.com/security).
2. Ensure **2-Step Verification** is enabled.
3. Visit [Google App Passwords](https://myaccount.google.com/apppasswords).
4. Create an App name (e.g. `Portfolio`) and generate a 16-character App Password.
5. In `backend/.env`, set:
   ```env
   SENDER_EMAIL=vikashbhardwaj430@gmail.com
   SENDER_PASSWORD=your_16_character_app_password
   RECEIVER_EMAIL=vikashbhardwaj430@gmail.com
   ```

### 3. Run the Backend
```bash
python app.py
```
The server will start at `http://127.0.0.1:5000`.

---

## 📡 API Endpoint

### `POST /api/contact`
**Headers**: `Content-Type: application/json`

**Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Data Analytics Opportunity",
  "message": "Hi Vikash, we would love to connect with you regarding a project!"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Thank you! Your message has been sent successfully to Vikash."
}
```
