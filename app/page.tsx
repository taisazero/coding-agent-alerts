const facts = [
  ['Recipient', 'One account owner'],
  ['Purpose', 'Emergency revert-ready alerts'],
  ['Frequency', 'Variable and event-driven'],
  ['Marketing', 'None'],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Coding Agent Emergency Alerts home">
          <span className="brand-mark" aria-hidden="true">EA</span>
          <span>Coding Agent Emergency Alerts</span>
        </a>
        <nav aria-label="Policy navigation">
          <a href="#consent">Consent</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <p className="eyebrow">Owner-only SMS notifications</p>
        <h1>Emergency alerts for production rollback decisions.</h1>
        <p className="lede">
          This private development tool sends a text only when a coding agent has prepared
          a production-emergency revert pull request and verified that it is ready for the
          account owner&apos;s merge decision.
        </p>
        <div className="fact-grid" aria-label="Campaign summary">
          {facts.map(([label, value]) => (
            <div className="fact" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="content-grid">
        <aside className="on-this-page" aria-label="On this page">
          <p>On this page</p>
          <a href="#purpose">Purpose</a>
          <a href="#consent">Consent flow</a>
          <a href="#messages">Message examples</a>
          <a href="#privacy">Privacy policy</a>
          <a href="#terms">Terms</a>
        </aside>

        <article>
          <section id="purpose">
            <p className="section-number">01</p>
            <h2>Campaign purpose</h2>
            <p>
              Coding Agent Emergency Alerts is a single-recipient operational notification
              service used by its owner. It does not send advertisements, promotions,
              fundraising messages, or messages on behalf of third parties. An alert is sent
              only after an automated release workflow attributes a production incident to a
              change, prepares a narrow revert, and verifies that the revert pull request is
              mergeable. The owner follows the included GitHub link and independently decides
              whether to merge.
            </p>
            <div className="notice">
              The service never merges, approves, or deploys code by SMS. It only reports that
              a verified emergency revert is ready for the owner&apos;s decision.
            </div>
          </section>

          <section id="consent">
            <p className="section-number">02</p>
            <h2>How consent is obtained</h2>
            <p>
              The account owner is the only recipient. Before any message can be sent, the
              owner runs a local, interactive setup program on the owner&apos;s Mac and deliberately
              enters the destination mobile number into macOS Keychain. The number is stored
              locally and cannot be supplied by a coding agent, a website visitor, an uploaded
              list, or a third party. Completing this setup is the owner&apos;s affirmative consent
              to receive these operational alerts.
            </p>
            <ol className="flow">
              <li><span>1</span><div><strong>Owner starts setup</strong><p>The owner launches the local configuration tool in an interactive terminal.</p></div></li>
              <li><span>2</span><div><strong>Owner enters one destination</strong><p>The destination number is entered directly into a protected Keychain prompt.</p></div></li>
              <li><span>3</span><div><strong>Sender stays locked</strong><p>Agents cannot alter the recipient or provide a destination at send time.</p></div></li>
              <li><span>4</span><div><strong>Owner remains in control</strong><p>Reply STOP to unsubscribe, or remove the local destination to revoke consent.</p></div></li>
            </ol>
            <p>
              SMS consent is optional and is not a condition of purchasing or using any other
              product or service. The service does not support enrollment through SMS keywords,
              public forms, or verbal consent. Numbers are never purchased, rented, scraped, or
              imported.
            </p>
          </section>

          <section id="messages">
            <p className="section-number">03</p>
            <h2>Representative messages</h2>
            <p>Messages identify the service, describe the emergency action, include a GitHub revert pull request link, and provide opt-out instructions.</p>
            <div className="message-card">
              <span>Sample 1</span>
              <p>From Coding Agent Emergency Alerts: EMERGENCY: Revert ready to merge. [One-sentence incident summary] [GitHub revert PR URL]. Reply STOP to unsubscribe.</p>
            </div>
            <div className="message-card">
              <span>Sample 2</span>
              <p>From Coding Agent Emergency Alerts: A production rollback PR is ready for your merge decision. [Incident impact summary] [GitHub revert PR URL]. Reply STOP to unsubscribe.</p>
            </div>
            <p className="fine-print">Messages contain embedded links to GitHub. They do not contain lending, age-gated, marketing, or promotional content.</p>
          </section>

          <section id="privacy">
            <p className="section-number">04</p>
            <h2>Privacy policy</h2>
            <p>
              The destination mobile number and messaging-consent record are used solely to
              deliver owner-authorized emergency operational alerts. Mobile information will
              not be sold, rented, or shared with third parties or affiliates for marketing or
              promotional purposes. No message content or mobile information is used for
              advertising.
            </p>
            <p>
              Twilio processes the destination number and message only as the communications
              service provider needed to deliver the alert. Local credentials and the
              destination number are stored in macOS Keychain and are not displayed to coding
              agents. A local delivery ledger stores only a deduplication key and delivery
              status, not phone numbers or message bodies.
            </p>
            <p>
              Message frequency varies and is expected to be rare because messages are sent
              only for qualifying production emergencies. Message and data rates may apply.
              Reply STOP to unsubscribe or HELP for assistance.
            </p>
          </section>

          <section id="terms">
            <p className="section-number">05</p>
            <h2>Terms of service</h2>
            <p>
              By completing the local opt-in setup, the account owner agrees to receive
              event-driven operational SMS alerts from Coding Agent Emergency Alerts. Alerts
              are informational and require the owner to independently review the linked pull
              request before taking action. Delivery is not guaranteed and this service is not
              a replacement for emergency services, incident-management systems, or human
              review.
            </p>
            <p>
              The owner may withdraw consent at any time by replying STOP. After opting out, no
              further alerts will be sent unless the owner affirmatively opts in again. Reply
              HELP for assistance. Message and data rates may apply. Message frequency varies.
            </p>
          </section>

          <footer>
            <p>Effective August 22, 2026</p>
            <a href="#top">Back to top ↑</a>
          </footer>
        </article>
      </div>
    </main>
  );
}
