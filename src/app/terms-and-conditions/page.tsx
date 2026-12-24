import Link from "next/link";
import { siteConfig } from "@/data/siteData";

export default function TermsAndConditionsPage() {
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
                className="hover:text-[#1E2538] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="text-[#1E2538] font-semibold"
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
            Terms &amp; Conditions
          </h1>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#6B7280]">
            <section className="space-y-3">
              <p>
                <strong>(A)</strong> &ldquo;The Instructor&rdquo; is an
                individual who is licensed or registered to legally charge
                anyone (either money or money&rsquo;s worth) for providing
                driving instruction in a car.
              </p>
              <p>
                <strong>(B)</strong> &ldquo;The Agent&rdquo; is Driving
                Instructor Services Ltd., whose registered office is at Suite
                209, Unit 9 Westfield Industrial Park, Waunarlwydd, Swansea SA5
                4SF and who has knowledge and is in the business of promoting
                intensive driving courses and/or also administering them on
                behalf of multi-car driving schools and individual self-employed
                driving instructors who trade in their own right.
              </p>
              <p>
                <strong>(C)</strong> The Agent also advises and assists persons
                wanting to learn to drive using a course of intensive driving
                lessons (&ldquo;the Pupil&rdquo;), and will introduce them to an
                Instructor and liaise between the Pupil and the Instructor to
                confirm a mutually acceptable schedule of driving lessons.
              </p>
              <p>
                <strong>(D)</strong> This process of promoting, administering,
                advising and assisting is called &ldquo;the Support Service&rdquo;
                and there may be ancillary elements to the Support Service that
                may be provided by the Agent, e.g. where the Agent books a
                driving test with the Driver and Vehicle Standards Agency
                (&ldquo;the DVSA&rdquo;) or arranges accommodation at a hotel or
                guest house for a residential course.
              </p>
              <p>
                <strong>(E)</strong> The Agent can, upon request, provide an
                invoice in respect of that portion of the course money that
                covers its own fee in providing the Support Service (&ldquo;the
                Agent&rsquo;s fee&rdquo;), which will be subject to VAT. The
                Agent will also account as &ldquo;Disbursements&rdquo; for any
                other monies collected on behalf of other suppliers, including
                those providing driving lessons, driving tests or accommodation.
                If a full VAT invoice is required for Disbursements, this must
                be obtained from the supplier of that service (assuming they are
                VAT registered).
              </p>
              <p>
                <strong>(F)</strong> Once a Pupil pays a deposit for a course
                and has been provided with these Terms in a durable medium, such
                as an email booking confirmation, this constitutes a booking
                and the Pupil will be deemed to have accepted these Terms without
                reservation. Once an Instructor has accepted a course booking
                and a retainer is forwarded to them by the Agent, the Instructor
                is also bound by these Terms. The Instructor has agreed to
                indemnify the Agent from any cause of action arising from their
                provision of driving lessons under any booking they accept and
                these are the Terms under which the Agent will provide the
                Support Service.
              </p>
              <p>
                <strong>(G)</strong> To avoid misunderstanding and to help
                monitor the quality of the Support Service, the Agent may record
                its telephone calls.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">
                1. Principal provider
              </h2>
              <p>
                The Instructor is the principal provider in this agreement
                between the parties and is responsible for all matters
                appertaining to the provision and conduct of driving lessons.
                The Agent cannot be held liable for the actions of the
                Instructor under any circumstances; however, the Agent will
                absolve the Instructor from responsibility for any error directly
                made by the Agent in providing the Support Service.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">
                2. Consumer Contracts (Information, Cancellation and Additional
                Charges) Regulations 2014 (&ldquo;the Act&rdquo;)
              </h2>
              <p>
                On booking a course the Pupil gives their express consent for
                Support Services to commence within the 14 day cancellation
                period normally provided for in the Act, and because of this,
                the Agent is entitled to retain the deposit paid by the Pupil in
                the event of cancellation by the Pupil at any time during the
                first 14 days of booking.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                3. Disabilities and Special needs
              </h2>
              <p>
                <strong>(i)</strong> Because of the nature of intensive courses,
                where a relatively large number of driving lessons are arranged
                in a very short period of time, some individuals may not be
                suitable to undertake such courses. It is recognised that both
                the Agent and the Instructor must be able to meet its
                obligations under the Equality Act, 2010, but it is the
                Pupil&rsquo;s responsibility to clearly notify the Agent of any
                disability or special needs that may affect a Pupil&rsquo;s
                ability to learn to drive prior to booking so that appropriate
                advice can be given or adjustments can be made.
              </p>
              <p>
                <strong>(ii)</strong> Any disability notified or becoming
                apparent after a course is booked will substantially reduce the
                Instructor&rsquo;s ability to make suitable adjustments on the
                lessons, and if the course proves unsuitable for the Pupil in
                those circumstances, the course will not be changed and no
                refund will be given.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                4. No guarantees
              </h2>
              <p>
                Any recommendation given or quotation provided by the Agent is
                an estimate for a course that is considered suitable based on
                the information given by the Pupil and the Agent&rsquo;s
                experience of the driver training industry. This is particularly
                important if the Pupil has a disability or special needs. There
                is no promise or guarantee:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  that any course will be suitable or sufficient for the
                  Pupil&rsquo;s needs
                </li>
                <li>
                  about the quality of the tuition provided or about the date
                  that a course or test will be arranged
                </li>
                <li>
                  that the personality and temperament of the Pupil and the
                  Instructor will be compatible or regarding the result of any
                  test conducted.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                5. Deposits, Balances and Charges
              </h2>
              <p>
                It is a condition of all bookings that any deposit paid by or on
                behalf of a Pupil is non-refundable. Balances are due payable no
                later than 30 days prior to course commencement. The Agent
                reserves the right to cancel any course without notice if the
                balance is not paid in full by the due date. The following
                Charges may also be applied by the Agent as appropriate:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>where balances are not received on time from the Pupil</li>
                <li>
                  where the arrangement or conduct of a course is not possible
                  due to delay by the Pupil or the Instructor
                </li>
                <li>
                  for additional work involved or consequences of the Pupil or
                  Instructor failing to complete the course as contracted
                </li>
                <li>
                  if a Pupil or Instructor requires a non-standard Support
                  Service.
                </li>
              </ul>
              <p>
                For the Pupil&rsquo;s peace of mind the Agent will hold all but
                &pound;25 of the Instructor&rsquo;s driving lesson fees in a
                ring-fenced client account until the intensive course begins
                (the &pound;25 being an initial retainer payable to the
                Instructor on reserving the course). Whilst the Agent is
                responsible for all money held in its client account, the
                Instructor is solely responsible for all lesson money once
                forwarded to them by the Agent.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                6. The course price includes:
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  free online theory assistance to help the Pupil prepare for
                  the theory test (if applicable)
                </li>
                <li>
                  a defined number of lesson hours conducted one-to-one by an
                  Instructor in their tuition vehicle, including all ancillary
                  costs, e.g. fuel, insurance, etc., including a pick up from
                  and return to one address on each pre-agreed lesson, and the
                  cost of a single theory and/or practical test, provided that
                  such a test was included in the quoted price when the booking
                  was made
                </li>
                <li>
                  the cost of administration of the Support Service and any
                  additional elements described on the booking confirmation.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                7. The course price does not include:
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  additional lessons over and above those specified in the
                  course quotation
                </li>
                <li>
                  any additional tests over and above those included in the
                  quotation
                </li>
                <li>
                  special requirements not notified to us on booking, such as
                  (but not limited to) an extended or weekend driving test
                </li>
                <li>
                  accommodation or travel costs associated with residential
                  courses
                </li>
                <li>out of pocket expenses incurred by the Pupil.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                8. The Pupil must:
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  make sure that their driving licence is accurate and up to
                  date and appropriate for the vehicle they are learning in
                </li>
                <li>
                  take their valid driving licence on any theory or practical
                  test that is booked, and on their driving lessons
                </li>
                <li>
                  notify the Agent prior to booking (and advise the Instructor
                  once allocated) of any disabilities or special circumstances
                  that may affect the conduct of the lessons or any driving test
                </li>
                <li>
                  complete the course within 6 months of the deposit having been
                  paid otherwise any remaining lessons untaken may be forfeited
                  with no further liability on the Agent to provide Support
                  Service or on the Instructor to conduct lessons. Where the
                  Agent or Instructor is willing to continue Support Service or
                  conduct lessons, an additional charge may be made.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                9. The Instructor is responsible for:
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  providing a suitably insured, dual controlled vehicle for the
                  requisite number of hours for the Pupil to learn in
                </li>
                <li>
                  ensuring that the vehicle will be fit for purpose throughout a
                  course
                </li>
                <li>
                  being licensed or registered by the DVSA for the provision of
                  driving lessons
                </li>
                <li>
                  making their best effort to get a pupil to the required
                  standard during the course
                </li>
                <li>
                  compensation or refunds for failure to provide driving lessons
                  as booked
                </li>
                <li>
                  any vehicle defect or failure that might reasonably have been
                  anticipated.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                10. Neither the Agent nor the Instructor is responsible for:
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>any test alterations made by the DVSA</li>
                <li>
                  any consequences resulting in a course not being taken for any
                  reason
                </li>
                <li>
                  any matters affecting the conduct of the course that are
                  outside the Agent and Instructor&rsquo;s direct control
                </li>
                <li>any Errors and Omissions, howsoever caused.</li>
              </ul>
              <p>
                In any event, the maximum claim that may be made against any
                party by a Pupil is limited to the value of the money paid by
                the Pupil for the course.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                11. The Lesson schedule
              </h2>
              <p>
                <strong>(i)</strong> After a deposit is paid by a Pupil, the
                Agent will liaise between the Pupil and the Instructor to
                arrange a Lesson schedule, which will be confirmed by email to
                both parties.
              </p>
              <p>
                <strong>(ii)</strong> If the Agent is not notified by both
                parties of any changes, or if the Agent has been notified of
                changes by one party that are subsequently disputed by the other
                party, the original Lesson schedule that the Agent had agreed
                will form the basis of any decision that the Agent may make on
                the matter in the event of a complaint. The Agent may charge a
                fee if called to investigate or adjudicate any dispute arising
                from changes that the Agent has played no part in or was not
                notified of.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                12. Split courses
              </h2>
              <p>
                <strong>(i)</strong> If a Pupil books a Split Course, i.e. where
                the practical test date is not booked at the same time that the
                driving lessons are booked (usually, but not necessarily,
                because the Pupil hasn&rsquo;t yet passed their theory test on
                booking a driving course and the Agent is therefore unable to
                apply for a practical test date until a theory pass certificate
                has been issued), then neither the Agent nor the Instructor can
                promise what dates will eventually be available from the DVSA
                for a practical test and Pupils must be aware that there may be
                a delay in obtaining an appropriate test date.
              </p>
              <p>
                <strong>(ii)</strong> In a Split Course it is extremely unlikely
                that any driving lessons that are confirmed on booking the
                course will be altered, even if the only available practical test
                date is several weeks after the date that the driving lessons
                have been booked for, although it is normal practice for some
                hours of the course to be held back to cover the day of the
                practical test. Alternatively, additional driving lessons can be
                booked directly with the Instructor if a Pupil feels that they
                need to maintain their driving standard during any delay in
                sitting the practical driving test.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                13. The driving test
              </h2>
              <p>
                <strong>(i)</strong> The Agent on request of the Pupil can
                forward a copy of the DVSA email confirmation of any test
                appointment to the email address provided by the Pupil. It is
                the Pupil&rsquo;s responsibility to advise the Agent in a timely
                manner if no test confirmation that they might reasonably be
                expecting from the Agent has been received. (Pupils should check
                their Spam box for receipt of such emails.) The Agent will also
                separately advise the Pupil and the Instructor of any practical
                test booked. If the DVSA email conflicts in any way with the
                information provided by the Agent, it is the Pupil&rsquo;s
                responsibility to let the Agent know immediately so that the
                matter can be investigated. The Agent will not accept any
                responsibility for any consequences arising from a Pupil&rsquo;s
                failure to notify of any discrepancy as required in this
                condition.
              </p>
              <p>
                <strong>(ii)</strong> Any driving test booked will only be taken
                if the Instructor feels that the Pupil stands a reasonable
                chance of passing it. Neither the Agent nor the Instructor
                promises that an Instructor will be able to give enough notice
                of cancellation to save a test fee if the Pupil doesn&rsquo;t get
                to the required standard, but if a test is cancelled, the
                Instructor will provide standard driving lessons as an
                alternative to whatever lesson hours had been booked to cover the
                test. Alternatively, a Pupil may make other arrangements to take
                the test in their own car, but the course test-lessons that
                would otherwise have been provided as part of the course will
                then be forfeit.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">
                14. Additional lessons
              </h2>
              <p>
                Pupils are entitled to book additional lessons directly with
                their Instructor at a rate to be determined by the Instructor,
                which may be more favourable than the course&rsquo;s hourly rate,
                but will be subject to the Instructor&rsquo;s own terms and
                conditions, and not subject to these Terms. The Agent may not be
                able to deal with any issues, queries or complaints arising from
                those additional lessons, although will always endeavour to
                liaise between the Pupil and the Instructor in the event of
                genuine dissatisfaction or grievance.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                15. Cancellation
              </h2>
              <p>
                <strong>(i)</strong> Cancellation of courses can only be made by
                the Pupil or the Instructor in person and must be made in
                writing directly to the Agent. Cancellations will only be deemed
                to have been received once confirmed by the Agent.
              </p>
              <p>
                <strong>(ii)</strong> A Cancellation form is provided in
                Schedule 1 at the end of these Terms, although the Pupil does
                not need to use this provided their instruction to cancel is
                clear to the Agent and can be relied upon. The Pupil should keep
                a copy of any notice of cancellation they have given for their
                own record as proof of same.
              </p>
              <p>
                <strong>(iii)</strong> All cancellations by Pupil will be
                subject to our Refunds policy.
              </p>
              <p>
                <strong>(iv)</strong> If cancellation is effected by the
                Instructor, the Agent may offer the Pupil an alternative course
                (subject to availability), at no extra charge to the Pupil. The
                Pupil may or may not accept that offer at their own discretion,
                otherwise the Instructor must provide a full refund of any
                monies paid to them, whilst the Agent will refund any fees held
                by themselves (less any disbursement already spent, such as, but
                not limited to, the cost of driving tests).
              </p>
              <p>
                <strong>(v)</strong> If an alternative course is agreed by the
                Pupil, these Terms will apply to that alternative course.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">16. Refunds</h2>
              <p>
                <strong>(i)</strong> In the event that a course is cancelled by
                the Pupil after the deposit but before the balance of the course
                has been paid, no refund of the deposit will be made, but the
                Pupil shall not be obliged to pay the balance. Where a course
                needs to be cancelled after a balance has been paid, the
                following refund will be made to the Pupil or (at the sole
                discretion of the Agent) the person who originally paid for the
                course:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  more than 30 days prior to course commencement &ndash; full
                  refund of the balance
                </li>
                <li>
                  less than 30 days but 21 days or more prior to course
                  commencement &ndash; 75% refund of the balance of the course
                </li>
                <li>
                  less than 21 days but 14 days or more prior to course
                  commencement &ndash; 50% refund of the balance of the course
                </li>
                <li>
                  less than 14 days prior to course commencement &ndash; No
                  refund.
                </li>
              </ul>
              <p>
                <strong>(ii)</strong> If the Instructor or the Agent cancels a
                course prior to commencement, the Pupil shall be entitled to a
                full refund of the course fee, including the Agent&rsquo;s fee
                and any unused Disbursements (unless the Pupil agrees and the
                Agent is able to reschedule the course with another Instructor).
                If the Instructor or the Agent cancels a course after
                commencement, the pupil shall be entitled to a refund of all
                unused lesson fees from the Instructor, plus the Agent&rsquo;s
                fee and any unused Disbursements.
              </p>
              <p>
                <strong>(iii)</strong> No claim can be made by any party for
                more than the value of the course.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                17. Exceptional circumstances
              </h2>
              <p>
                In exceptional circumstances, the Agent may at their sole
                discretion liaise with the Pupil and the Instructor to either:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  reschedule the course at the convenience of all parties, or
                </li>
                <li>
                  make an ex-gratia refund of part or all of a balance greater
                  than that proportion described in the Refunds clause above.
                </li>
              </ul>
              <p>
                It is agreed by the Pupil and the Instructor that
                &ldquo;exceptional circumstances&rdquo; will be determined by
                the Agent, who will consider the reason for cancellation, the
                amount of notice that was given, and the impact any cancellation
                might have on the parties involved. If a course is to be
                rescheduled, there may be an additional fee to be paid.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                18. Complaints
              </h2>
              <p>
                <strong>(i)</strong> Any complaint about any matter must in the
                first instance be notified to the Agent in writing within 24
                hours of any incident that has given rise to their complaint,
                and full relevant details provided so that the complaint can be
                properly investigated.
              </p>
              <p>
                <strong>(ii)</strong> If a complaint relates to arrangements
                made or agreed directly between the Pupil and the Instructor to
                which the Agent has not been a party, the Agent may refuse to
                deal with such complaints, or may require an additional fee to
                be paid in order to investigate any such complaint in detail on
                behalf of the other parties.
              </p>
              <p>
                <strong>(iii)</strong> The Agent is acting on behalf of the
                Instructor (and possibly others) and may not be able to deal
                with complaints to the Pupil&rsquo;s entire satisfaction. In
                those circumstances, the Pupil has the right to take the matter
                further directly against the party being complained about.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#1E2538]">
                19. Variation of Terms
              </h2>
              <p>
                <strong>(i)</strong> The Agent reserves the right to make minor
                changes to these Terms without notice. In the event that these
                Terms are varied such that they substantially affect either the
                Pupil or the Instructor, the Agent reserves the right to either
                carry on with the contract under the original Terms, otherwise
                either the Pupil or the Instructor shall have the right to
                cancel the contract and the Pupil shall be provided with an
                appropriate refund.
              </p>
              <p>
                <strong>(ii)</strong> No person, including the Instructor, is
                authorised to alter or amend any of these Terms except the
                Agent, and then only when confirmed in writing.
              </p>
              <p>
                <strong>(iii)</strong> If anything that the parties have been
                told or that they may have seen conflicts in any way with the
                clauses of these Terms, these Terms will take precedent.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#1E2538]">
                20. Severability and Governing law
              </h2>
              <p>
                If any provision of these Terms is held to be unenforceable, a
                booking will remain in effect with the unenforceable provision
                omitted unless omission would frustrate the intent of the
                parties, in which case the booking will immediately terminate.
                These Terms will be construed according to the laws of England
                and Wales.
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