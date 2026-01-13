import Container from "../common/Container";
import SocialIcon from "../common/SocialIcon";

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <Container>
        {/* Top Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 py-16">
          {/* Company */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>About us</li>
              <li>Investor Relations</li>
              <li>Terms & conditions</li>
              <li>Privacy policy</li>
              <li>Anti-discrimination policy</li>
              <li>ESG Impact</li>
              <li>Careers</li>
            </ul>
          </div>

          {/* For Customers */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">For customers</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Homcru reviews</li>
              <li>Categories near you</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* For Professionals */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              For professionals
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Register as a professional</li>
            </ul>
          </div>

          {/* Social & Apps */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Social links</h4>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mb-6">
              {/* Twitter / X */}
              <SocialIcon>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1aa1f2"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-twitter-icon lucide-twitter"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </SocialIcon>

              {/* Facebook */}
              <SocialIcon>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#384df0"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-facebook-icon lucide-facebook"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialIcon>

              {/* Instagram */}
              <SocialIcon>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ff00d0"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-instagram-icon lucide-instagram"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </SocialIcon>

              {/* LinkedIn */}
              <SocialIcon>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0a66c2"
                  stroke-width="0.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-linkedin-icon lucide-linkedin"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </SocialIcon>
            </div>

            {/* App Buttons (Same Size) */}
            <div className="space-y-3">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                className="h-12"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-12"
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t" />

        {/* Bottom Footer */}
        <div className="py-6 text-sm text-gray-500">
          <p className="mb-2">* As on December 31, 2025</p>
          <p>
            © Copyright 2026 Homcru Technologies Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
