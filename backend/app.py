import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
# Enable CORS for all routes to allow frontend requests
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Configuration
SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
# The email account used to send the notification
SENDER_EMAIL = os.getenv("SENDER_EMAIL", "vikashbhardwaj430@gmail.com")
# Gmail App Password (16 characters, free generated from Google Account Security)
SENDER_PASSWORD = os.getenv("SENDER_PASSWORD", "")
# Destination email address where you want to receive portfolio submissions
RECEIVER_EMAIL = os.getenv("RECEIVER_EMAIL", "vikashbhardwaj430@gmail.com")


def send_email_notification(name, sender_email, subject, message):
    """
    Sends an email notification using Python's standard built-in smtplib library (100% free).
    """
    # Create multipart message
    msg = MIMEMultipart("alternative")
    msg["Subject"] = f"🔔 Portfolio Contact: {subject if subject else 'New Message from ' + name}"
    msg["From"] = f"Portfolio Bot <{SENDER_EMAIL}>"
    msg["To"] = RECEIVER_EMAIL
    msg["Reply-To"] = sender_email

    timestamp = datetime.now().strftime("%B %d, %Y at %I:%M %p")

    # Plain text fallback version
    text_content = f"""
New Contact Form Submission Received!
======================================
Name: {name}
Email: {sender_email}
Subject: {subject if subject else 'N/A'}
Date & Time: {timestamp}

Message:
--------------------------------------
{message}
--------------------------------------
Sent directly from your portfolio website contact form.
"""

    # Rich HTML styled email
    html_content = f"""
<!DOCTYPE html>
<html>
<head>
  <style>
    body {{ font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0f172a; margin: 0; padding: 20px; }}
    .container {{ max-width: 600px; margin: 0 auto; background: #1e293b; border-radius: 16px; overflow: hidden; border: 1px solid #334155; color: #f8fafc; }}
    .header {{ background: linear-gradient(135deg, #4f46e5, #06b6d4); padding: 25px; text-align: center; }}
    .header h1 {{ margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; }}
    .header p {{ margin: 5px 0 0 0; color: #e2e8f0; font-size: 13px; }}
    .content {{ padding: 30px; }}
    .field {{ margin-bottom: 18px; }}
    .label {{ font-size: 11px; text-transform: uppercase; color: #94a3b8; font-weight: 700; letter-spacing: 0.5px; margin-bottom: 4px; }}
    .value {{ font-size: 15px; color: #f1f5f9; font-weight: 500; }}
    .message-box {{ background: #0f172a; border-radius: 12px; padding: 20px; border-left: 4px solid #6366f1; margin-top: 15px; font-size: 14px; line-height: 1.6; color: #e2e8f0; white-space: pre-wrap; }}
    .footer {{ background: #0f172a; padding: 15px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #334155; }}
    .button {{ display: inline-block; padding: 10px 20px; margin-top: 15px; background: #4f46e5; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 13px; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✉️ New Portfolio Inquiry</h1>
      <p>Received via your Portfolio Contact Form</p>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Sender Name</div>
        <div class="value">{name}</div>
      </div>
      <div class="field">
        <div class="label">Sender Email</div>
        <div class="value"><a href="mailto:{sender_email}" style="color: #38bdf8; text-decoration: none;">{sender_email}</a></div>
      </div>
      <div class="field">
        <div class="label">Subject</div>
        <div class="value">{subject if subject else 'General Inquiry'}</div>
      </div>
      <div class="field">
        <div class="label">Received On</div>
        <div class="value">{timestamp}</div>
      </div>
      <div class="field" style="margin-top: 20px;">
        <div class="label">Message Body</div>
        <div class="message-box">{message}</div>
      </div>
      <div style="text-align: center;">
        <a href="mailto:{sender_email}?subject=Re: {subject if subject else 'Your message to Vikash'}" class="button">Reply to {name}</a>
      </div>
    </div>
    <div class="footer">
      This is an automated notification sent from your Vikash Portfolio contact form backend.
    </div>
  </div>
</body>
</html>
"""

    part1 = MIMEText(text_content, "plain", "utf-8")
    part2 = MIMEText(html_content, "html", "utf-8")
    msg.attach(part1)
    msg.attach(part2)

    # If SENDER_PASSWORD is not provided, simulate success in console for development
    if not SENDER_PASSWORD:
        print("\n" + "="*50)
        print("[DEMO MODE / NO PASSWORD SET] Email Received:")
        print(f"From: {name} <{sender_email}>")
        print(f"Subject: {subject}")
        print(f"Message: {message}")
        print("="*50 + "\n")
        return True, "Email logged successfully (Set SENDER_PASSWORD in .env for live delivery)"

    # Send through SMTP
    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
        server.ehlo()
        server.starttls()
        server.ehlo()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.sendmail(SENDER_EMAIL, RECEIVER_EMAIL, msg.as_string())

    return True, "Email sent successfully"


@app.route("/", methods=["GET"])
@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint to verify backend status."""
    return jsonify({
        "status": "online",
        "service": "Vikash Portfolio Contact API (Flask + Python smtplib)",
        "configured_receiver": RECEIVER_EMAIL,
        "smtp_configured": bool(SENDER_PASSWORD)
    }), 200


@app.route("/api/contact", methods=["POST"])
def handle_contact():
    """Endpoint to receive contact form submissions from the portfolio frontend."""
    try:
        data = request.get_json()

        if not data:
            return jsonify({"success": False, "error": "Invalid request: JSON body required"}), 400

        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        subject = data.get("subject", "").strip()
        message = data.get("message", "").strip()

        # Simple validation
        if not name:
            return jsonify({"success": False, "error": "Name is required"}), 400
        if not email or "@" not in email:
            return jsonify({"success": False, "error": "A valid email address is required"}), 400
        if not message:
            return jsonify({"success": False, "error": "Message content is required"}), 400

        # Attempt sending the email via Python standard smtplib
        success, note = send_email_notification(name, email, subject, message)

        return jsonify({
            "success": True,
            "message": "Thank you! Your message has been sent successfully to Vikash.",
            "note": note
        }), 200

    except smtplib.SMTPAuthenticationError:
        return jsonify({
            "success": False,
            "error": "SMTP Authentication failed. Please check your Gmail App Password in .env."
        }), 500
    except Exception as e:
        print(f"Error handling contact submission: {str(e)}")
        return jsonify({
            "success": False,
            "error": f"Failed to send email: {str(e)}"
        }), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    print(f"🚀 Portfolio Flask Contact Backend running on http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=True)
