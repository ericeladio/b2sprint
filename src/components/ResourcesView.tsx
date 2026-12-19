import { ExternalLink } from 'lucide-react'
import { finalCheckSteps, resourceGroups } from '../data/curriculum'

export function ResourcesView() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero__text">
          <h1 className="page-hero__title">All the links in one place</h1>
          <p className="page-hero__sub">
            Free British Council, BBC Learning English and Engoo resources used in the 12-week plan.
          </p>
        </div>
      </section>

      <section className="card final-check" aria-labelledby="final-check-title">
        <div className="section-heading">
          <div>
            <h2 id="final-check-title" className="section-heading__title">
              Week 13 · Final check: British Council EnglishScore
            </h2>
            <p className="section-heading__sub">
              Your exam is the British Council EnglishScore. Use this checklist after finishing Month 3.
            </p>
          </div>
        </div>
        <div className="final-check__grid">
          {finalCheckSteps.map((step) => (
            <div key={step.title} className="final-check__step">
              <h3>{step.title}</h3>
              <ul>
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="resource-grid">
        {resourceGroups.map((group) => (
          <section key={group.id} className="card resource-card" aria-labelledby={`res-${group.id}`}>
            <h2 id={`res-${group.id}`} className="resource-card__title">
              {group.title}
            </h2>
            <p className="resource-card__desc">{group.description}</p>
            <ul className="resource-card__list">
              {group.items.map((item) => (
                <li key={item.url}>
                  <a
                    className="resource-link"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <span>{item.label}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="plan-note">
        <p>
          Lessons are free to access, but some British Council pages may ask you to create a free
          account to save your results. If a link cannot be opened from your network, use the
          category link on the same card and find the lesson by its exact title.
        </p>
      </section>
    </div>
  )
}
