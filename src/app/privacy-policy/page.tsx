import Link from "next/link";
import { siteConfig } from "@/data/siteData";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#6B7280]">
      {/* HEADER */}
      <header className="bg-[#F4F6FA] border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="w-11 h-11 rounded-md bg-black text-white flex flex-col items-center justify-center shrink-0 shadow-sm"
            >
              <span className="text-base font-bold leading-none">
                {siteConfig.shortMark}
              </span>
              <span className="text-[6px] tracking-tight text-gray-300 mt-0.5">
                Instructor4U
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#4B5563]">
              <Link href="/" className="hover:text-[#1E2538] transition-colors">
                Home
              </Link>
              <Link
                href="/privacy-policy"
                className="text-[#1E2538] font-semibold"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#1E2538] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </nav>
          </div>

          <Link
            href="/#download"
            className="inline-block bg-[#10C48B] hover:bg-[#0DAE7B] text-white text-xs font-semibold px-7 py-3 rounded-full shadow-sm transition-colors"
          >
            Download
          </Link>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main className="flex-1 py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-xs font-semibold text-[#2D7CF6] hover:underline"
          >
            &larr; Back to Home
          </Link>

          <h1 className="mt-6 text-3xl md:text-4xl font-extrabold text-[#1E2538]">
            Privacy Policy
          </h1>

          <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#6B7280]">
            <section className="space-y-3">
              <p>
                At Instructor4You, accessible from Instructor4You.com, one of
                our main priorities is the privacy of our visitors. This Privacy
                Policy document contains types of information that is collected
                and recorded by Instructor4You and how we use it.
              </p>
              <p>
                If you have additional questions or require more information
                about our Privacy Policy, do not hesitate to contact us.
              </p>
              <p>
                This Privacy Policy applies only to our online activities and is
                valid for visitors to our website with regards to the information
                that they shared and/or collect in Instructor4You. This policy is
                not applicable to any information collected offline or via
                channels other than this website.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">Consent</h2>
              <p>
                By using our website, you hereby consent to our Privacy Policy
                and agree to its terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                Information We Collect
              </h2>
              <p>
                The personal information that you are asked to provide, and the
                reasons why you are asked to provide it, will be made clear to you
                at the point we ask you to provide your personal information.
              </p>
              <p>
                If you contact us directly, we may receive additional
                information about you such as your name, email address, phone
                number, the contents of the message and/or attachments you may
                send us, and any other information you may choose to provide.
              </p>
              <p>
                When you register for an Account, we may ask for your contact
                information, including items such as name, company name,
                address, email address, and telephone number.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                How We Use Your Information
              </h2>
              <p>
                We use the information we collect in various ways, including to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Provide, operate, and maintain our website</li>
                <li>Improve, personalize, and expand our website</li>
                <li>Understand and analyze how you use our website</li>
                <li>Develop new products, services, features, and functionality</li>
                <li>
                  Communicate with you, either directly or through one of our
                  partners, including for customer service, to provide you with
                  updates and other information relating to the website, and for
                  marketing and promotional purposes
                </li>
                <li>Send you emails</li>
                <li>Find and prevent payment fraud</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">Log Files</h2>
              <p>
                Instructor4You follows a standard procedure of using log files.
                These files log visitors when they visit websites. All hosting
                companies do this and a part of hosting services&rsquo;
                analytics. The information collected by log files include
                internet protocol (IP) addresses, browser type, Internet Service
                Provider (ISP), date and time stamp, referring/exit pages, and
                possibly the number of clicks. These are not linked to any
                information that is personally identifiable. The purpose of the
                information is for analyzing trends, administering the site,
                tracking users&rsquo; movement on the website, and gathering
                demographic information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                Advertising Partners Privacy Policies
              </h2>
              <p>
                You may consult this list to find the Privacy Policy for each of
                the advertising partners of Instructor4You.
              </p>
              <p>
                Third-party ad servers or ad networks use technologies like
                cookies, JavaScript, or Web Beacons that are used in their
                respective advertisements and links that appear on
                Instructor4You, which are sent directly to users&rsquo; browser.
                They automatically receive your IP address when this occurs.
                These technologies are used to measure the effectiveness of
                their advertising campaigns and/or to personalize the
                advertising content that you see on websites that you visit.
              </p>
              <p>
                Note that Instructor4You has no access to or control over these
                cookies that are used by third-party advertisers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                Third Party Privacy Policies
              </h2>
              <p>
                Instructor4You&rsquo;s Privacy Policy does not apply to other
                advertisers or websites. Thus, we are advising you to consult
                the respective Privacy Policies of these third-party ad servers
                for more detailed information. It may include their practices
                and instructions about how to opt-out of certain options.
              </p>
              <p>
                You can choose to disable cookies through your individual
                browser options. To know more detailed information about cookie
                management with specific web browsers, it can be found at the
                browsers&rsquo; respective websites.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                CCPA Privacy Rights (Do Not Sell My Personal Information)
              </h2>
              <p>
                Instructor4You&rsquo;s Privacy Policy does not apply to other
                advertisers or websites. Thus, we are advising you to consult
                the respective Privacy Policies of these third-party ad servers
                for more detailed information. It may include their practices
                and instructions about how to opt-out of certain options.
              </p>
              <p>
                You can choose to disable cookies through your individual
                browser options. To know more detailed information about cookie
                management with specific web browsers, it can be found at the
                browsers&rsquo; respective websites.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                GDPR Data Protection Rights
              </h2>
              <p>
                We would like to make sure you are fully aware of all of your
                data protection rights. Every user is entitled to the following:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>The right to access</strong> &ndash; You have the
                  right to request copies of your personal data. We may charge
                  you a small fee for this service.
                </li>
                <li>
                  <strong>The right to rectification</strong> &ndash; You have the
                  right to request that we correct any information you believe
                  is inaccurate. You also have the right to request that we
                  complete the information you believe is incomplete.
                </li>
                <li>
                  <strong>The right to erasure</strong> &ndash; You have the
                  right to request that we erase your personal data, under
                  certain conditions.
                </li>
                <li>
                  <strong>The right to restrict processing</strong> &ndash; You
                  have the right to request that we restrict the processing of
                  your personal data, under certain conditions.
                </li>
                <li>
                  <strong>The right to object to processing</strong> &ndash; You
                  have the right to object to our processing of your personal
                  data, under certain conditions.
                </li>
                <li>
                  <strong>The right to data portability</strong> &ndash; You
                  have the right to request that we transfer the data that we
                  have collected to another organization, or directly to you,
                  under certain conditions.
                </li>
              </ul>
              <p>
                If you make a request, we have one month to respond to you. If
                you would like to exercise any of these rights, please contact
                us.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                Children&rsquo;s Information
              </h2>
              <p>
                Another part of our priority is adding protection for children
                while using the internet. We encourage parents and guardians to
                observe, participate in, and/or monitor and guide their online
                activity.
              </p>
              <p>
                Instructor4You does not knowingly collect any Personal
                Identifiable Information from children under the age of 13. If
                you think that your child provided this kind of information on
                our website, we strongly encourage you to contact us immediately
                and we will do our best efforts to promptly remove such
                information from our records.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">
                Changes to the Privacy Policy
              </h2>
              <p>
                We may update our Privacy Policy from time to time. Thus, we
                advise you to review this page periodically for any changes. We
                will notify you of any changes by posting the new Privacy Policy
                on this page. These changes are effective immediately, after
                they are posted on this page.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">Contact Us</h2>
              <p>
                If you have any questions or suggestions about our Privacy
                Policy, do not hesitate to contact us at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[#2D7CF6] underline"
                >
                  {siteConfig.email}
                </a>{" "}
                or{" "}
                {/* <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-[#2D7CF6] underline"
                >
                  {siteConfig.phone}
                </a> */}
                .
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-gray-100">
              <h2 className="text-lg font-bold text-[#1E2538]">ADIs</h2>
              <p>
                All Approved Driving Instructors (ADIs) are responsible for
                ensuring the following:
              </p>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>Their ADI badge is valid and up-to-date at all times.</li>
                <li>They have appropriate car insurance coverage in place.</li>
                <li>
                  Their Disclosure and Barring Service (DBS) check is current
                  and up-to-date.
                </li>
                <li>Their driver&rsquo;s license is valid and up-to-date.</li>
                <li>
                  They adhere to the Driver and Vehicle Standards Agency (DVSA)
                  code of conduct at all times.
                </li>
              </ol>
              <p>
                By fulfilling these responsibilities, ADIs can maintain the
                highest standards of professionalism and ensure a safe and
                effective learning environment for their students.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">Learners</h2>
              <p>
                All learners are responsible for ensuring the following:
              </p>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>
                  Their driver&rsquo;s license is valid and up-to-date at all
                  times.
                </li>
                <li>
                  They do not change their location without prior approval.
                </li>
                <li>
                  They conduct themselves in a respectful and considerate manner
                  at all times.
                </li>
                <li>
                  Any complaints or issues are reported through the designated
                  mobile application.
                </li>
              </ol>
              <p>
                By adhering to these requirements, learners can ensure a smooth
                and successful learning experience.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* BLUE FOOTER */}
      <footer className="bg-gradient-to-b from-[#2E7CF6] to-[#2671EA] text-white py-10 text-center">
        <div className="max-w-4xl mx-auto px-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-white/90">
          <span>&copy; 2026 {siteConfig.brandName}. All rights reserved.</span>
          <span className="hidden sm:inline text-white/30">|</span>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
            {siteConfig.email}
          </a>
          {/* <span className="hidden sm:inline text-white/30">|</span>
          <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
            {siteConfig.phone}
          </a> */}
        </div>
      </footer>
    </div>
  );
}