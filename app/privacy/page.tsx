/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { DocPage, H3, List, Mail, Note, P, type DocSection } from "@/components/site/Doc";

export const metadata: Metadata = pageMetadata("Privacy Policy", "How Forge handles your account, Bible study, and Lumen information.", "/privacy");

const SECTIONS: DocSection[] = [
  {
    id: "commitment",
    title: "Our Commitment to Your Privacy",
    body: (
      <>
        <P>Forge is a Bible reading and personal faith study app operated by Matthew Talma. This policy describes information used to provide accounts, Bible study, Lumen conversations, personal goals, and Forge Plus subscriptions.</P>
        <P><strong>We will never sell your data.</strong> We do not use your information for cross-app advertising tracking.</P>
      </>
    ),
  },
  {
    id: "collect",
    title: "Information We Collect",
    body: (
      <>
        <H3>Information You Provide</H3>
        <List items={[
          "Account information: email, account identifiers, sign-in providers, and any optional name or profile photo",
          "Questions for Lumen, conversations, notes, highlights, journal entries, goals, memories, and reading history",
          "Faith preferences and home-church information, which may reveal religious beliefs",
          "Subscription product identifiers, purchase and renewal status, entitlement dates, and usage allowances. Apple processes payment details; Forge does not receive your payment-card information.",
          "Support communications and feedback",
        ]} />
        <H3>Information We Collect Automatically</H3>
        <List items={[
          "Device and browser information",
          "Usage patterns and feature interactions",
          "IP addresses and request information received by our service providers",
          "Optional precise or approximate device location and search queries sent directly to Google Places for church searches",
          "Notification tokens, service timestamps, usage counts, and diagnostic information",
          "Technical information to improve app performance",
        ]} />
        <Note><strong>Note:</strong> We collect minimal data necessary to provide our service. We don't track you across other websites or build advertising profiles.</Note>
      </>
    ),
  },
  {
    id: "use",
    title: "How We Use Your Information",
    body: (
      <List items={[
        <><strong>To provide our service:</strong> Enable Bible reading, account access, saved content, Lumen responses, goals, and subscriptions</>,
        <><strong>To improve our platform:</strong> Maintain service performance, reliability, security, and usage allowances</>,
        <><strong>To communicate with you:</strong> Send enabled notifications and service updates, and respond to support requests</>,
        <><strong>To ensure safety:</strong> Prevent abuse and unauthorized account access</>,
        <><strong>To comply with legal obligations:</strong> Only when required by law or to protect our users</>,
      ]} />
    ),
  },
  {
    id: "share",
    title: "How We Share Your Information",
    body: (
      <>
        <Note lead>We don't sell, rent, or trade your personal information. Period.</Note>
        <P>We only share your information in these limited circumstances:</P>
        <List items={[
          <><strong>At your request:</strong> Process content you send to Lumen or use in a connected feature. We do not publish your private conversations, notes, or journal entries to other users.</>,
          <><strong>Service providers:</strong> Clerk for authentication, OpenAI for AI processing, Google Places for church search, Apple for purchases and device services, and providers of hosting, storage, and encryption-key services</>,
          <><strong>Legal requirements:</strong> When required by law or to protect user safety (we'll notify you unless prohibited)</>,
          <><strong>Business transfers:</strong> In the unlikely event of a merger or acquisition, with the same privacy commitments</>,
        ]} />
      </>
    ),
  },
  {
    id: "lumen",
    title: "Lumen, Encryption, and Background Work",
    body: (
      <>
        <P>When you ask Lumen a question, your request and relevant context are sent to Forge and OpenAI to generate a response. Context can include the passage you are reading and content or preferences supplied for the conversation or goal. This requires readable content even when saved copies are encrypted. Lumen can make mistakes.</P>
        <P>Forge disables OpenAI response storage through the API's store setting. This setting does not by itself eliminate service-provider security or abuse-monitoring retention. OpenAI processes requests under its applicable service terms and data policies.</P>
        <P>Private saved content is encrypted on your device before synchronization. Full saved conversations use your device-held vault key. To let Lumen work while you are away, the app temporarily lends the server a separate key for shared content: notes, highlights, journal entries, reading information, goals, memories, short conversation summaries, and church preferences. The service and its AI provider can use this content to prepare relevant work. Full saved conversations keep their separate device-held key. Device-only goals and church preferences marked private are excluded. The grant renews when you use the app and expires after 14 days without renewal. Signing out requests deletion of the grant; if that request cannot reach the server, the app retries on the next launch and the grant still expires on its existing schedule.</P>
        <P>Keep your recovery key safe: losing access to the encryption key can make saved content unrecoverable. You can review and manage Lumen memories in the app.</P>
      </>
    ),
  },
  {
    id: "location",
    title: "Optional Location and Church Search",
    body: (
      <>
        <P>Church search sends queries and, if permitted, your precise or approximate location directly from your device to Google Places. Forge's church-search server does not receive that location fix. Google processes the request under its own terms and privacy policies. A church you choose and its details can become part of saved preferences or relevant Lumen context.</P>
        <P>You can search by name or place without granting device location access. Change location permission in iOS Settings.</P>
      </>
    ),
  },
  {
    id: "retention",
    title: "Retention and Account Deletion",
    body: (
      <>
        <P>Saved information remains associated with your account while needed to provide the service, unless you delete it or your account. Some operational, transaction, security, backup, or legally required records may be retained separately. Third-party providers apply their applicable retention policies.</P>
        <P>To delete your account, open your profile, choose Account, then Delete account. Deleting an account does not cancel a subscription billed by Apple. Manage or cancel that separately in your Apple Account subscription settings.</P>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your Privacy Rights",
    body: (
      <>
        <P>You have control over your information:</P>
        <List items={[
          <><strong>Access:</strong> Request a copy of all data we have about you</>,
          <><strong>Correction:</strong> Update or correct any inaccurate information</>,
          <><strong>Deletion:</strong> Delete your account and associated data</>,
          <><strong>Portability:</strong> Request a copy of your data. Encrypted content may require access from your device.</>,
          <><strong>Opt-out:</strong> Unsubscribe from communications at any time</>,
        ]} />
        <Note><strong>Contact us at <Mail address="support@forge-app.io" /></strong> to exercise any of these rights. We'll respond within 30 days.</Note>
      </>
    ),
  },
  {
    id: "security",
    title: "Data Security",
    body: (
      <>
        <P>We use encryption and account controls to protect your information. No system can guarantee complete security. Measures include:</P>
        <List items={[
          "Encryption in transit and at rest",
          "Device encryption of private saved content",
          "Limited access on a need-to-know basis",
          "Temporary grants for background goal processing",
          "Account session and sign-in controls",
        ]} />
      </>
    ),
  },
  {
    id: "children",
    title: "Children's Privacy",
    body: <P>Forge is not intended for users under 13 years of age. We don't knowingly collect information from children under 13. If you're a parent and believe we have information about your child, please contact us immediately at <Mail address="support@forge-app.io" />.</P>,
  },
  {
    id: "international",
    title: "International Users",
    body: <P>Forge operates primarily in the United States. If you're using our service from outside the US, your information may be transferred to and processed in the United States. Service providers may also process information in other countries where they operate, subject to applicable requirements.</P>,
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: (
      <>
        <P>We may update this privacy policy to reflect changes in our practices or legal requirements. When we make significant changes, we'll:</P>
        <List items={[
          "Provide additional notice when required by applicable law",
          "Post a notice on our website",
          'Update the "Last updated" date at the top of this policy',
        ]} />
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    body: (
      <>
        <P>For privacy questions or requests, contact Matthew Talma at the email below.</P>
        <P><strong>Email:</strong> <Mail address="support@forge-app.io" /></P>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <DocPage
      label="PRIVACY"
      title="Privacy Policy"
      intro="How Forge handles your account, Bible study, and Lumen information."
      updated="December 8, 2026"
      sections={SECTIONS}
    />
  );
}
