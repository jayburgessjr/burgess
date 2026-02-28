import React from 'react';

export default function Perspective() {
  return (
    <section style={{ padding: '120px 60px', background: '#111111' }}>
      <div className="perspective-grid" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100, alignItems: 'start',
      }}>
        <div className="reveal">
          <div className="section-label">Perspective</div>
          <h2 className="section-title" style={{ marginBottom: 40 }}>
            The<br /><em>Strategy Gap</em>
          </h2>
        </div>

        <div className="reveal">
          <p style={{
            fontSize: 19, color: '#c8c8c8', lineHeight: 1.9,
            fontWeight: 300, marginBottom: 28,
          }}>
            Imagine running a business where every important decision is a coin flip.
            You have spreadsheets, dashboards, reports — but none of them tell you
            what you actually need to know. You're working harder every year,
            but profit margins aren't growing.
          </p>
          <p style={{
            fontSize: 19, color: '#c8c8c8', lineHeight: 1.9,
            fontWeight: 300, marginBottom: 28,
          }}>
            Fortune 500 companies solved this decades ago. They have entire teams
            dedicated to strategic clarity, data intelligence, and AI advantage.
            But until now, that caliber of strategic support wasn't accessible to everyone else.
          </p>
          <p style={{
            fontFamily: 'Cormorant Garamond, serif', fontSize: 24,
            fontStyle: 'italic', color: '#c9a84c', lineHeight: 1.6,
            fontWeight: 300,
          }}>
            That's what I change.
          </p>
          <p style={{
            fontSize: 19, color: '#888', lineHeight: 1.9,
            fontWeight: 300, marginTop: 28,
          }}>
            You know your industry. You know your customers. But do you have the
            strategic framework to see where the real opportunities are hiding?
            I bring the analytical rigor, strategic frameworks, and technology
            knowledge that Fortune 500 companies take for granted.
            You bring the business knowledge. Together, we find what's been invisible.
          </p>
        </div>
      </div>
    </section>
  );
}
