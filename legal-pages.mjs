const email = '<a href="mailto:support@terravexor.com">support@terravexor.com</a>';
const phone = '<a href="tel:+18886086340">+1 (888) 608-6340</a>';
const contact = `Email ${email} or call ${phone}.`;

export const supportDetails = `<div class="contact-note"><div><h3>Detailed support</h3><p>${contact} Include your workspace name, a description of the issue, and when it happened.</p></div></div>`;

function legalPage(sections) {
 const contents = sections.map(([id,title]) => `<li><a href="#${id}">${title}</a></li>`).join('');
 const body = sections.map(([id,title,paragraphs]) => `<section aria-labelledby="${id}"><h2 id="${id}">${title}</h2>${paragraphs.map(text => `<p>${text}</p>`).join('')}</section>`).join('');
 return `<section class="container prose"><nav aria-label="On this page"><h2>On this page</h2><ul>${contents}</ul></nav>${body}</section>`;
}

export const privacyBody = legalPage([
 ['scope','Who and what this policy covers',[
  'Terravexor Technologies handles information when you visit terravexor.com, contact support, sign into Terravexor Workspaces, or use a Terravexor trial or subscription. Organizations that use Workspaces decide who can access their workspace and which supported systems they connect.'
 ]],
 ['collection','Information we handle',[
  '<strong>Accounts and organizations.</strong> We handle work email addresses, sign-in sessions, profiles, organization records, workspace roles, and invitations. Profiles may include your name, job title, and department.',
  '<strong>Connected systems.</strong> Where an integration is available and authorized, we may process supported device inventory and synchronization information to display it to workspace administrators. The information available depends on the integration and permissions granted.',
  '<strong>Inquiries and support.</strong> We handle contact details, topic, message, applicable consent choices, and follow-up correspondence. Leave out passwords, access tokens, full card numbers, and confidential system details.',
  '<strong>Billing.</strong> We handle the plan, license quantity, billing cycle, subscription status, and identifiers used to link an organization to Stripe. Stripe handles payment details entered on its Checkout and Customer Portal pages.',
  '<strong>Technical information.</strong> Hosting and authentication providers may process IP addresses, request information, and service logs for delivery, troubleshooting, and abuse prevention.'
 ]],
 ['uses','How we use information',[
  'We use information to deliver the service, authenticate users, manage organization access, respond to support requests, administer subscriptions, protect accounts, diagnose issues, and comply with applicable obligations. We may use service and support feedback to improve the product.'
 ]],
 ['sharing','Service providers and workspace access',[
  'Netlify hosts the website and Workspaces and processes site form submissions. Supabase provides Workspaces authentication and database services. Resend delivers Workspaces authentication emails. Stripe processes Checkout, subscriptions, invoices, and payment management. See the <a href="https://stripe.com/privacy">Stripe Privacy Policy</a> for its handling of payment information.',
  'Workspace owners and administrators can see information their permissions allow. Optional Microsoft integrations process information according to permissions the organization grants. We may disclose information to providers that help us deliver the service, when legally required, or as needed to protect account and service security.'
 ]],
 ['cookies','Cookies and browser storage',[
  'Workspaces uses browser storage for authentication and session handling. Service providers may use cookies or similar technologies for secure sign-in, fraud prevention, and checkout. Blocking necessary storage may affect those features.'
 ]],
 ['retention','Retention and security',[
  'We retain information as needed to operate accounts, handle billing and support, maintain or restore service, prevent abuse, and meet applicable obligations. Retention can differ by type of record. We use measures such as encrypted connections, authentication, and workspace access controls. Notify support promptly if you suspect unauthorized access.'
 ]],
 ['requests','Your choices and privacy requests',[
  'You can update supported profile information in Workspaces. For access and information managed by your organization, start with its workspace administrator. For information Terravexor handles directly, you can request access, correction, or deletion. We may verify your identity and may retain records needed for security, billing, or legal obligations. Other rights may apply depending on where you live.'
 ]],
 ['updates','Changes and contact',[
  `We will post updates here and revise the effective date. For privacy questions or requests, contact us. ${contact} See also our <a href="/terms/">Terms of Service</a>.`
 ]]
]);

export const termsBody = legalPage([
 ['acceptance','Scope and acceptance',[
  'These terms cover terravexor.com, Terravexor Workspaces, and Terravexor trials and subscriptions made available to you. By using the services, you agree to these terms. If you act for an organization, you represent that you have the authority to do so. A separately signed agreement controls the services it covers if it conflicts with these terms.'
 ]],
 ['accounts','Accounts and administration',[
  'Provide accurate account and billing information and protect your sign-in access. Workspace administrators are responsible for invitations, roles, connected systems, and actions they authorize for their organization. Give each person only the access they need and contact support promptly about suspected unauthorized use.'
 ]],
 ['use','Acceptable use',[
  'Use Terravexor for lawful, authorized purposes. Connect or administer devices, accounts, and systems only when you have permission. You may not impersonate others, bypass access controls, distribute malicious software, interfere with service availability, or collect or disclose information without authorization. Follow applicable rules when handling employee and device data.'
 ]],
 ['previews','Previews and availability',[
  'Some features are available as previews or to selected organizations. Preview features, integrations, and availability may change. Preview access carries no guaranteed service level. Review the feature limitations before relying on the service for production-critical work.'
 ]],
 ['billing','Plans, prices, and renewals',[
  'When paid subscriptions are available for your workspace, an authorized administrator can select the plan, device license quantity, and billing term. Stripe Checkout displays the price, currency, interval, and terms for the order. Monthly and annual plans renew at the applicable interval unless canceled before renewal. Review any price or billing changes displayed before confirming a plan or quantity change.'
 ]],
 ['trials','Paid Business evaluation',[
  'One $25 USD payment covers all devices in one organization for 31 days from payment. By default, Business starts after 31 days for the selected number of devices at $9 per device monthly or $84 per device annually. To avoid recurring charges, choose Auto-renew off before checkout or turn off renewal through Billing before the trial ends. Each organization may purchase it once. Upgrading is optional. A credit of up to $25 applies to the first Business invoice, limited to the invoice subtotal. Unused credit does not carry forward. Existing free trials keep their original checkout terms.'
 ]],
 ['cancellation','Payment methods, invoices, and cancellation',[
  'When available, open the Stripe Customer Portal from Workspaces under Administration and Billing. You can manage a payment method, view invoices, and request cancellation there. Review the cancellation effective date before confirming. If you cannot access the portal or believe a charge is incorrect, contact support with your workspace name and invoice reference. Applicable purchase terms and law govern refunds.'
 ]],
 ['data','Your data and third-party integrations',[
  'You retain your rights in the information you provide. You authorize us and our providers to process it as needed to provide, secure, and support the services under our <a href="/privacy/">Privacy Policy</a>. You are responsible for having permission to provide information and connect third-party systems. Those services may have their own terms and privacy practices.'
 ]],
 ['ownership','Terravexor materials',[
  'Terravexor and its licensors retain their rights in the software, website, documentation, and branding. You may use the services within your authorized workspace and applicable plan. Separate authorization is required to use the Terravexor name or marks beyond identifying the product.'
 ]],
 ['suspension','Service changes and restrictions',[
  'We may update or discontinue features or restrict access in response to misuse, security issues, unpaid charges, or legal requirements. Contact support if you believe a restriction is incorrect. Cancellation of billing and deletion of personal information are separate requests.'
 ]],
 ['limitations','Service limitations',[
  'To the extent allowed by applicable law, the services are provided as available. We do not guarantee uninterrupted access, complete or current information from connected systems, or suitability for a particular production requirement. These terms preserve any rights and remedies that applicable law makes non-waivable.'
 ]],
 ['contact','Updates and support',[
  `We post updated terms here and revise the effective date. For questions about your account, billing, or these terms, contact us. ${contact} You can also use the <a href="/support/">support form</a>.`
 ]]
]);
