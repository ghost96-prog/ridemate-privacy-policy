import React, { useState } from 'react';
import './App.css';

function App() {
  const [lastUpdated] = useState('May 13, 2026');

  return (
    <div className="privacy-policy-container">
      {/* Header Section */}
      <div className="privacy-header">
        <div className="header-content">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last Updated: {lastUpdated}</p>
          <p className="header-description">
            Your privacy is important to us. This policy explains how RideMate collects,
            uses, and protects your personal information when you use our ride-hailing service.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="privacy-main-content">
        <div className="policy-sections">
          {/* Section 1 */}
          <section id="information" className="policy-card">
            <h2>1. Information We Collect</h2>
            <div className="card-content">
              <h3>Personal Information</h3>
              <p>When you create an account and use RideMate, we collect the following personal information:</p>
              <ul>
                <li><strong>Account Information:</strong> Your full name, email address, phone number, and profile photo</li>
                <li><strong>Ride Information:</strong> Pickup and drop-off locations, trip history, and timestamps</li>
                <li><strong>Payment Information:</strong> EcoCash details, transaction history, and payment records (we do not store full payment credentials)</li>
                <li><strong>Device Information:</strong> Unique device identifiers</li>
                <li><strong>Location Data:</strong> Real-time location when the app is in use, and background location tracking during active rides</li>
              </ul>

              <h3>Driver-Specific Information</h3>
              <p>If you register as a driver on RideMate, we additionally collect:</p>
              <ul>
                <li>Driver's license information and verification documents</li>
                <li>Vehicle registration, insurance details, and vehicle photos</li>
                <li>License plate number and vehicle make/model</li>
                <li>Background check information (where required by law)</li>
                <li>Driver rating and feedback from passengers</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section id="usage" className="policy-card">
            <h2>2. How We Use Your Information</h2>
            <div className="card-content">
              <p>We use the collected information for the following legitimate business purposes:</p>

              <div className="info-box">
                <h4>Provide and Improve Services</h4>
                <p>Match passengers with drivers, process bookings, calculate fares, optimize routes, and improve app functionality.</p>
              </div>

              <div className="info-box">
                <h4>Safety and Security</h4>
                <p>Verify user identities, monitor for fraudulent activity, ensure compliance with our terms of service, and protect community safety.</p>
              </div>

              <div className="info-box">
                <h4>Communication</h4>
                <p>Send booking confirmations, trip updates, service announcements, and respond to customer support inquiries.</p>
              </div>

              <div className="info-box">
                <h4>Personalization</h4>
                <p>Customize your experience, show relevant trip suggestions, remember your preferences, and provide personalized recommendations.</p>
              </div>

              <div className="info-box">
                <h4>Legal Compliance</h4>
                <p>Comply with applicable laws, regulations, legal processes, and enforce our rights and agreements.</p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section id="sharing" className="policy-card">
            <h2>3. Information Sharing and Disclosure</h2>
            <div className="card-content">
              <p>We do not sell your personal information. We share your information only in the following circumstances:</p>

              <div className="sharing-box">
                <h4>Between Passengers and Drivers</h4>
                <p>When you book a ride, we share your name, pickup location, and trip details with the assigned driver. Drivers share their name, vehicle information, photo, license plate, and real-time location with passengers for safety and coordination.</p>
              </div>

              <div className="sharing-box">
                <h4>Service Providers</h4>
                <p>We work with trusted third-party service providers who assist with mapping and navigation (Google Maps), cloud storage, and customer support tools.</p>
              </div>

              <div className="sharing-box">
                <h4>Legal Requirements</h4>
                <p>We may disclose your information if required by law, court order, government regulation, or to protect the rights, property, and safety of RideMate, our users, or others.</p>
              </div>

              <div className="sharing-box">
                <h4>Business Transfers</h4>
                <p>In the event of a merger, acquisition, reorganization, or sale of assets, your information may be transferred as part of the transaction. We will notify you of any such change.</p>
              </div>

              <div className="sharing-box">
                <h4>With Your Consent</h4>
                <p>We may share your information for other purposes with your explicit consent.</p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section id="security" className="policy-card">
            <h2>4. Data Security</h2>
            <div className="card-content">
              <p>We implement industry-standard security measures to protect your information from unauthorized access, alteration, disclosure, or destruction:</p>
              <ul>
                <li><strong>Encryption:</strong> All data transmitted between your device and our servers is encrypted using TLS/SSL protocols (256-bit encryption)</li>
                <li><strong>Access Controls:</strong> Strict access controls limit employee access to user data on a need-to-know basis</li>
                <li><strong>Regular Audits:</strong> We regularly review our security practices and conduct vulnerability assessments and penetration testing</li>
                <li><strong>Secure Storage:</strong> Personal information is stored on secure servers with firewalls, intrusion detection systems, and multiple layers of protection</li>
                <li><strong>Data Minimization:</strong> We only collect and retain information necessary for legitimate business purposes</li>
              </ul>

              <div className="warning-alert">
                <strong>Important Notice:</strong> While we take reasonable precautions, no method of transmission over the internet or electronic storage is 100% secure. You use RideMate at your own risk. If you suspect any security breach, please contact us immediately.
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section id="rights" className="policy-card">
            <h2>5. Your Rights and Choices</h2>
            <div className="card-content">
              <p>Depending on your location, you may have the following rights regarding your personal information:</p>

              <div className="rights-grid">
                <div className="right-item">
                  <strong>Access</strong>
                  <p>Request a copy of the personal information we hold about you</p>
                </div>
                <div className="right-item">
                  <strong>Correction</strong>
                  <p>Update or correct inaccurate information in your profile</p>
                </div>
                <div className="right-item">
                  <strong>Deletion</strong>
                  <p>Request deletion of your account and associated data (right to be forgotten)</p>
                </div>
                <div className="right-item">
                  <strong>Opt-out</strong>
                  <p>Disable location tracking or unsubscribe from marketing communications</p>
                </div>
                <div className="right-item">
                  <strong>Data Portability</strong>
                  <p>Receive your data in a structured, machine-readable format</p>
                </div>
                <div className="right-item">
                  <strong>Restrict Processing</strong>
                  <p>Limit how we use your information in certain circumstances</p>
                </div>
              </div>

              <p className="rights-note">To exercise these rights, contact us at <a href="mailto:gkmangezi09@gmail.com">gkmangezi09@gmail.com</a>. We will respond within 30 days.</p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="cookies" className="policy-card">
            <h2>6. Cookies and Tracking Technologies</h2>
            <div className="card-content">
              <p>RideMate uses cookies and similar tracking technologies to enhance your experience:</p>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for basic app functionality and security</li>
                <li><strong>Preference Cookies:</strong> Remember your language and display preferences</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how users interact with our service</li>
                <li><strong>Location Storage:</strong> Saves your recent locations for quick access</li>
              </ul>
              <p>You can manage cookie preferences through your device settings. Disabling cookies may affect certain features of the app.</p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="contact" className="policy-card">
            <h2>7. Contact Information</h2>
            <div className="card-content">
              <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>

              <div className="contact-details">
                <div className="contact-row">
                  <span className="contact-label">Email:</span>
                  <span>gkmangezi09@gmail.com</span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Phone:</span>
                  <span>+263 78 355 6354</span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">WhatsApp:</span>
                  <span>+263 78 355 6354</span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Address:</span>
                  <span>12 Barrett Road, Sunnyside, Bulawayo, Zimbabwe</span>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Support Hours:</span>
                  <span>Monday-Friday: 8:00 AM - 6:00 PM | Saturday-Sunday: 9:00 AM - 2:00 PM</span>
                </div>
              </div>
            </div>
          </section>

          {/* Consent Banner */}
          <div className="consent-banner">
            <p><strong>By using RideMate, you consent to the collection and use of your information as described in this Privacy Policy.</strong> We may update this policy from time to time. Continued use of the service constitutes acceptance of any changes.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="privacy-footer">
        <p>&copy; 2026 RideMate. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Terms of Service</a>
          <span className="separator">|</span>
          <a href="#">Privacy Policy</a>
          <span className="separator">|</span>
          <a href="#">Cookie Policy</a>
          <span className="separator">|</span>
          <a href="#">GDPR Compliance</a>
        </div>
      </div>
    </div>
  );
}

export default App;