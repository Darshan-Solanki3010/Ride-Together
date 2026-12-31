"use client";

type Props = { onBack: () => void };

export default function Profile({ onBack }: Props) {
  return (
    <section className="profile-card">
      <p className="eyebrow">Account</p>
      <h2>Profile</h2>
      <p>Manage your Ride Together account details.</p>
      <div className="profile-details">
        <span><strong>Name</strong> Ride Together User</span>
        <span><strong>Email</strong> user@example.com</span>
        <span><strong>Phone</strong> +91 00000 00000</span>
      </div>
      <button type="button" className="secondary" onClick={onBack}>Back to rides</button>
    </section>
  );
}
