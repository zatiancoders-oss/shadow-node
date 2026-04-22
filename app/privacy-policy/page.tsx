import React from 'react';

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#050510] text-gray-300 py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-12 uppercase tracking-tight">
          Privacy <span className="text-primary">Policy</span>
        </h1>
        
        <div className="space-y-8 text-lg leading-relaxed">
          <section>
            <h2 className="text-2xl font-orbitron font-bold text-white mb-4 uppercase">1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us when you create an account, purchase a service, or communicate with us. This may include your name, email address, payment information, and any other information you choose to provide.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-orbitron font-bold text-white mb-4 uppercase">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, to process transactions, and to communicate with you about your account and our products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-orbitron font-bold text-white mb-4 uppercase">3. Data Security</h2>
            <p>
              We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-orbitron font-bold text-white mb-4 uppercase">4. Cookies</h2>
            <p>
              We use cookies and similar technologies to provide and support our services and each of the uses outlined and described in this section of our policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-orbitron font-bold text-white mb-4 uppercase">5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us via our Discord server.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
