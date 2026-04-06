import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Flag,
  Gavel,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Shield,
  UserRound,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import './App.css'

const roles = [
  {
    key: 'admin',
    label: 'Admin',
    icon: Shield,
    accentClass: 'admin',
    heroTitle: 'Control the complete CitizenConnect platform',
    heroText:
      'Monitor system operations, approve workflows, and keep every civic process transparent.',
    summary: [
      { label: 'Users Managed', value: '1,248', icon: Users },
      { label: 'Open Cases', value: '86', icon: ClipboardList },
      { label: 'Resolved Today', value: '34', icon: CheckCircle2 },
    ],
    panels: [
      {
        title: 'Admin Priorities',
        items: [
          'Review new politician verification requests',
          'Audit platform usage and community health',
          'Track unresolved public issue escalations',
        ],
      },
      {
        title: 'System Alerts',
        items: [
          '2 reports are pending moderation review',
          '1 district has missing representative details',
          'Engagement rate increased by 14% this week',
        ],
      },
    ],
    actions: [
      { id: 'manage-users', label: 'Manage users', icon: Users },
      { id: 'approve-accounts', label: 'Approve accounts', icon: BadgeCheck },
      { id: 'review-reports', label: 'Review reports', icon: FileSearch },
    ],
  },
  {
    key: 'politician',
    label: 'Politician',
    icon: Building2,
    accentClass: 'politician',
    heroTitle: 'Stay connected with citizen concerns',
    heroText:
      'Track constituency issues, communicate updates, and demonstrate responsive leadership.',
    summary: [
      { label: 'Assigned Issues', value: '42', icon: Flag },
      { label: 'Responses Sent', value: '18', icon: Megaphone },
      { label: 'Meetings Scheduled', value: '7', icon: BadgeCheck },
    ],
    panels: [
      {
        title: 'Constituency Snapshot',
        items: [
          'Road maintenance requests lead this week',
          'Water supply complaints decreased by 8%',
          'Town hall reminder scheduled for Friday',
        ],
      },
      {
        title: 'Action Queue',
        items: [
          'Respond to 5 urgent infrastructure requests',
          'Publish progress note for ward sanitation plan',
          'Confirm attendance for citizen forum',
        ],
      },
    ],
    actions: [
      { id: 'view-constituents', label: 'View constituents', icon: Users },
      { id: 'post-update', label: 'Post update', icon: Megaphone },
      { id: 'resolve-issue', label: 'Resolve issue', icon: Flag },
    ],
  },
  {
    key: 'citizen',
    label: 'Citizen',
    icon: UserRound,
    accentClass: 'citizen',
    heroTitle: 'Raise concerns and follow civic progress',
    heroText:
      'Report issues, view updates from representatives, and engage in transparent governance.',
    summary: [
      { label: 'Reported Issues', value: '5', icon: ClipboardList },
      { label: 'Issues Resolved', value: '2', icon: CheckCircle2 },
      { label: 'Community Alerts', value: '9', icon: Bell },
    ],
    panels: [
      {
        title: 'Your Activity',
        items: [
          'Streetlight complaint is under review',
          'Garbage collection request marked in progress',
          'Ward feedback survey closes tomorrow',
        ],
      },
      {
        title: 'Recommended Next Steps',
        items: [
          'Upload evidence for your latest road complaint',
          'Follow your area representative for announcements',
          'Vote on the most urgent neighborhood issue',
        ],
      },
    ],
    actions: [
      { id: 'report-issue', label: 'Report issue', icon: ClipboardList },
      { id: 'track-status', label: 'Track status', icon: CheckCircle2 },
      { id: 'view-announcements', label: 'View announcements', icon: Bell },
    ],
  },
  {
    key: 'moderator',
    label: 'Moderator',
    icon: Gavel,
    accentClass: 'moderator',
    heroTitle: 'Keep the platform accurate and respectful',
    heroText:
      'Review submissions, resolve flagged content, and help maintain public trust across the portal.',
    summary: [
      { label: 'Flagged Posts', value: '11', icon: FileSearch },
      { label: 'Reviewed Today', value: '29', icon: CheckCircle2 },
      { label: 'Community Reports', value: '6', icon: Bell },
    ],
    panels: [
      {
        title: 'Moderation Queue',
        items: [
          'Verify 3 duplicate issue reports',
          'Review 2 abusive comment flags',
          'Confirm authenticity of 1 urgent media upload',
        ],
      },
      {
        title: 'Quality Checks',
        items: [
          'Ensure issue descriptions contain district data',
          'Reject spam submissions with missing evidence',
          'Escalate policy violations to admin',
        ],
      },
    ],
    actions: [
      { id: 'review-flags', label: 'Review flags', icon: FileSearch },
      { id: 'escalate-case', label: 'Escalate case', icon: Bell },
      { id: 'approve-content', label: 'Approve content', icon: CheckCircle2 },
    ],
  },
]

const roleMap = Object.fromEntries(roles.map((role) => [role.key, role]))

const politicianIssues = [
  {
    id: 'road-01',
    citizen: 'Asha Kumar',
    location: 'Ward 12',
    title: 'Broken road near school zone',
    problem:
      'Students are struggling to cross the damaged road safely during school hours.',
    status: 'Urgent',
  },
  {
    id: 'water-02',
    citizen: 'Rahul Das',
    location: 'Green Park',
    title: 'Irregular water supply',
    problem:
      'Water is available only for one hour in the morning and families are affected daily.',
    status: 'In review',
  },
]

const citizenIssueSeed = [
  {
    id: 'citizen-01',
    title: 'Streetlight not working',
    location: 'Ward 5',
    details: 'The main streetlight near the bus stop has been off for three nights.',
    status: 'Under review',
  },
  {
    id: 'citizen-02',
    title: 'Garbage collection delay',
    location: 'Lake View',
    details: 'Waste has not been collected since Monday and the area needs urgent cleaning.',
    status: 'In progress',
  },
]

const citizenAnnouncements = [
  {
    id: 'announcement-01',
    title: 'Town hall meeting this Saturday',
    body: 'Residents are invited to discuss local road and water issues at the community hall.',
    date: 'Saturday · 10:00 AM',
  },
  {
    id: 'announcement-02',
    title: 'Ward sanitation drive launched',
    body: 'Cleaning teams will cover Green Park, Lake View, and Market Road over the next two days.',
    date: 'This week',
  },
]

const politicianUpdateSeed = [
  {
    id: 'update-01',
    title: 'Water supply restoration work started',
    body: 'Maintenance teams are inspecting the main pipeline and repairs are underway.',
  },
]

function LoginPage() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')?.toString().trim() || 'guest@citizenconnect.app'
    const role = formData.get('role')?.toString() || 'citizen'

    navigate(`/dashboard/${role}`, {
      state: {
        email,
      },
    })
  }

  return (
    <main className="app-shell">
      <section className="login-hero">
        <div className="hero-badge">CitizenConnect</div>
        <h1>Login to access your civic dashboard</h1>
        <p>
          Sign in as an admin, politician, citizen, or moderator to view the
          tools designed for your role.
        </p>
        <div className="role-preview-grid">
          {roles.map((role) => {
            const RoleIcon = role.icon

            return (
              <article key={role.key} className={`role-preview-card ${role.accentClass}`}>
                <div className="role-preview-icon">
                  <RoleIcon size={20} strokeWidth={2.1} />
                </div>
                <h2>{role.label}</h2>
                <p>{role.heroTitle}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="login-card">
        <div className="login-card-header">
          <span className="section-tag">Secure Access</span>
          <h2>Choose your role</h2>
          <p>Use this demo login to open the role-specific dashboard experience.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              defaultValue="user@citizenconnect.app"
              placeholder="Enter your email"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              defaultValue="password123"
              placeholder="Enter your password"
              required
            />
          </label>

          <label className="field">
            <span>Login as</span>
            <select name="role" defaultValue="citizen">
              {roles.map((role) => (
                <option key={role.key} value={role.key}>
                  {role.label}
                </option>
              ))}
            </select>
          </label>

          <button className="primary-button" type="submit">
            Continue to dashboard
            <ArrowRight size={18} strokeWidth={2.2} />
          </button>
        </form>
      </section>
    </main>
  )
}

function DashboardPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { role } = useParams()
  const config = roleMap[role]
  const [selectedActions, setSelectedActions] = useState({})
  const [replies, setReplies] = useState(() =>
    Object.fromEntries(politicianIssues.map((issue) => [issue.id, ''])),
  )
  const [sentReplies, setSentReplies] = useState({})
  const [managedIssues, setManagedIssues] = useState(politicianIssues)
  const [citizenIssues, setCitizenIssues] = useState(citizenIssueSeed)
  const [citizenForm, setCitizenForm] = useState({
    title: '',
    location: '',
    details: '',
  })
  const [citizenNotice, setCitizenNotice] = useState('')
  const [politicianUpdates, setPoliticianUpdates] = useState(politicianUpdateSeed)
  const [politicianForm, setPoliticianForm] = useState({
    title: '',
    body: '',
  })
  const CurrentRoleIcon = config?.icon

  if (!config) {
    return <Navigate to="/" replace />
  }

  const displayName = location.state?.email?.split('@')[0] || `${config.label.toLowerCase()} user`
  const activeAction = selectedActions[role] || config.actions[0]?.id
  const activeActionConfig =
    config.actions.find((action) => action.id === activeAction) || config.actions[0]

  const handleReplyChange = (issueId, value) => {
    setReplies((currentReplies) => ({
      ...currentReplies,
      [issueId]: value,
    }))
  }

  const handleReplySubmit = (issueId) => {
    const message = replies[issueId]?.trim()

    if (!message) {
      return
    }

    setSentReplies((currentReplies) => ({
      ...currentReplies,
      [issueId]: message,
    }))

    setManagedIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              status: 'Reply sent',
            }
          : issue,
      ),
    )

    setReplies((currentReplies) => ({
      ...currentReplies,
      [issueId]: '',
    }))
  }

  const handleCitizenFormChange = (field, value) => {
    setCitizenForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const handleCitizenIssueSubmit = (event) => {
    event.preventDefault()

    const nextIssue = {
      id: `citizen-${Date.now()}`,
      title: citizenForm.title.trim(),
      location: citizenForm.location.trim(),
      details: citizenForm.details.trim(),
      status: 'Submitted',
    }

    setCitizenIssues((currentIssues) => [nextIssue, ...currentIssues])
    setCitizenForm({
      title: '',
      location: '',
      details: '',
    })
    setCitizenNotice('Your issue has been reported and added to track status.')
    setSelectedActions((currentActions) => ({
      ...currentActions,
      citizen: 'track-status',
    }))
  }

  const handlePoliticianFormChange = (field, value) => {
    setPoliticianForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const handlePoliticianUpdateSubmit = (event) => {
    event.preventDefault()

    const title = politicianForm.title.trim()
    const body = politicianForm.body.trim()

    if (!title || !body) {
      return
    }

    setPoliticianUpdates((currentUpdates) => [
      {
        id: `update-${Date.now()}`,
        title,
        body,
      },
      ...currentUpdates,
    ])
    setPoliticianForm({
      title: '',
      body: '',
    })
  }

  const handleResolveIssue = (issueId) => {
    setManagedIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              status: 'Resolved',
            }
          : issue,
      ),
    )
  }

  const renderActionWorkspace = () => {
    if (role === 'citizen') {
      if (activeActionConfig.id === 'report-issue') {
        return (
          <section className="action-workspace">
            <div className="workspace-header">
              <span className="section-tag">Citizen Action</span>
              <h2>Report a new issue</h2>
              <p>Submit a concern with location and details so the team can review it.</p>
            </div>

            <form className="workspace-form" onSubmit={handleCitizenIssueSubmit}>
              <label className="field">
                <span>Issue title</span>
                <input
                  value={citizenForm.title}
                  onChange={(event) => handleCitizenFormChange('title', event.target.value)}
                  placeholder="Example: Drainage overflow on Market Road"
                  required
                />
              </label>

              <label className="field">
                <span>Location</span>
                <input
                  value={citizenForm.location}
                  onChange={(event) => handleCitizenFormChange('location', event.target.value)}
                  placeholder="Enter ward or area"
                  required
                />
              </label>

              <label className="field field-full">
                <span>Issue details</span>
                <textarea
                  value={citizenForm.details}
                  onChange={(event) => handleCitizenFormChange('details', event.target.value)}
                  placeholder="Describe the issue clearly..."
                  rows="5"
                  required
                />
              </label>

              <button className="primary-button workspace-submit" type="submit">
                Report issue
              </button>
            </form>
          </section>
        )
      }

      if (activeActionConfig.id === 'track-status') {
        return (
          <section className="action-workspace">
            <div className="workspace-header">
              <span className="section-tag">Citizen Action</span>
              <h2>Track reported issues</h2>
              <p>View the current status of all issues you have submitted.</p>
            </div>

            {citizenNotice && <div className="workspace-notice">{citizenNotice}</div>}

            <div className="workspace-card-list">
              {citizenIssues.map((issue) => (
                <article key={issue.id} className="workspace-card">
                  <div className="workspace-card-header">
                    <div>
                      <h3>{issue.title}</h3>
                      <p className="reply-meta">{issue.location}</p>
                    </div>
                    <span className="reply-status">{issue.status}</span>
                  </div>
                  <p className="workspace-copy">{issue.details}</p>
                </article>
              ))}
            </div>
          </section>
        )
      }

      if (activeActionConfig.id === 'view-announcements') {
        return (
          <section className="action-workspace">
            <div className="workspace-header">
              <span className="section-tag">Citizen Action</span>
              <h2>Community announcements</h2>
              <p>Read the latest notices published for your area.</p>
            </div>

            <div className="workspace-card-list">
              {citizenAnnouncements.map((announcement) => (
                <article key={announcement.id} className="workspace-card">
                  <div className="workspace-card-header">
                    <div>
                      <h3>{announcement.title}</h3>
                      <p className="reply-meta">{announcement.date}</p>
                    </div>
                  </div>
                  <p className="workspace-copy">{announcement.body}</p>
                </article>
              ))}
            </div>
          </section>
        )
      }
    }

    if (role === 'politician') {
      if (activeActionConfig.id === 'view-constituents') {
        return (
          <section className="action-workspace">
            <div className="workspace-header">
              <span className="section-tag">Politician Action</span>
              <h2>Citizen concerns</h2>
              <p>Review the people and issues currently waiting for your response.</p>
            </div>

            <div className="workspace-card-list">
              {managedIssues.map((issue) => (
                <article key={issue.id} className="workspace-card">
                  <div className="workspace-card-header">
                    <div>
                      <h3>{issue.citizen}</h3>
                      <p className="reply-meta">
                        {issue.location} · {issue.title}
                      </p>
                    </div>
                    <span className="reply-status">{issue.status}</span>
                  </div>
                  <p className="workspace-copy">{issue.problem}</p>
                </article>
              ))}
            </div>
          </section>
        )
      }

      if (activeActionConfig.id === 'post-update') {
        return (
          <section className="action-workspace">
            <div className="workspace-header">
              <span className="section-tag">Politician Action</span>
              <h2>Post a public update</h2>
              <p>Share work progress and announcements with citizens.</p>
            </div>

            <form className="workspace-form" onSubmit={handlePoliticianUpdateSubmit}>
              <label className="field">
                <span>Update title</span>
                <input
                  value={politicianForm.title}
                  onChange={(event) => handlePoliticianFormChange('title', event.target.value)}
                  placeholder="Example: Road repair schedule confirmed"
                  required
                />
              </label>

              <label className="field field-full">
                <span>Message</span>
                <textarea
                  value={politicianForm.body}
                  onChange={(event) => handlePoliticianFormChange('body', event.target.value)}
                  placeholder="Write the update for citizens..."
                  rows="5"
                  required
                />
              </label>

              <button className="primary-button workspace-submit" type="submit">
                Publish update
              </button>
            </form>

            <div className="workspace-card-list">
              {politicianUpdates.map((update) => (
                <article key={update.id} className="workspace-card">
                  <div className="workspace-card-header">
                    <div>
                      <h3>{update.title}</h3>
                      <p className="reply-meta">Latest politician update</p>
                    </div>
                  </div>
                  <p className="workspace-copy">{update.body}</p>
                </article>
              ))}
            </div>
          </section>
        )
      }

      if (activeActionConfig.id === 'resolve-issue') {
        return (
          <section className="action-workspace">
            <div className="workspace-header">
              <span className="section-tag">Politician Action</span>
              <h2>Resolve assigned issues</h2>
              <p>Mark issues as resolved once action has been completed.</p>
            </div>

            <div className="workspace-card-list">
              {managedIssues.map((issue) => (
                <article key={issue.id} className="workspace-card">
                  <div className="workspace-card-header">
                    <div>
                      <h3>{issue.title}</h3>
                      <p className="reply-meta">
                        {issue.citizen} · {issue.location}
                      </p>
                    </div>
                    <span className="reply-status">{issue.status}</span>
                  </div>
                  <p className="workspace-copy">{issue.problem}</p>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handleResolveIssue(issue.id)}
                    disabled={issue.status === 'Resolved'}
                  >
                    {issue.status === 'Resolved' ? 'Resolved' : 'Mark as resolved'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        )
      }
    }

    return (
      <section className="action-workspace">
        <div className="workspace-header">
          <span className="section-tag">{config.label} Action</span>
          <h2>{activeActionConfig.label}</h2>
          <p>This action is now selected for the {config.label.toLowerCase()} dashboard.</p>
        </div>
      </section>
    )
  }

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className={`brand-icon ${config.accentClass}`}>
            <LayoutDashboard size={20} strokeWidth={2.2} />
          </div>
          <div>
            <span className="section-tag">CitizenConnect</span>
            <h2>{config.label} Portal</h2>
          </div>
        </div>

        <div className="role-identity-card">
          <div className={`brand-icon ${config.accentClass}`}>
            {CurrentRoleIcon && <CurrentRoleIcon size={20} strokeWidth={2.2} />}
          </div>
          <div className="role-identity-copy">
            <span className="section-tag">Logged in role</span>
            <h3>{config.label}</h3>
            <p>You now stay inside your own dashboard after login.</p>
          </div>
        </div>

        <button className="ghost-button" type="button" onClick={() => navigate('/')}>
          <LogOut size={18} strokeWidth={2.2} />
          Log out
        </button>
      </aside>

      <section className="dashboard-content">
        <header className={`dashboard-hero ${config.accentClass}`}>
          <div>
            <span className="section-tag">Welcome back</span>
            <h1>{config.heroTitle}</h1>
            <p>{config.heroText}</p>
          </div>
          <div className="user-badge">
            <span className="user-label">Signed in as</span>
            <strong>{displayName}</strong>
          </div>
        </header>

        <section className="summary-grid" aria-label={`${config.label} summary`}>
          {config.summary.map((item) => {
            const SummaryIcon = item.icon

            return (
              <article key={item.label} className="summary-card">
                <div className={`summary-icon ${config.accentClass}`}>
                  <SummaryIcon size={20} strokeWidth={2.2} />
                </div>
                <span className="summary-value">{item.value}</span>
                <span className="summary-label">{item.label}</span>
              </article>
            )
          })}
        </section>

        <section className="panel-grid" aria-label={`${config.label} details`}>
          {config.panels.map((panel) => (
            <article key={panel.title} className="info-panel">
              <h2>{panel.title}</h2>
              <ul className="panel-list">
                {panel.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="actions-panel">
          <div>
            <span className="section-tag">Quick actions</span>
            <h2>What would you like to do next?</h2>
          </div>
          <div className="actions-grid">
            {config.actions.map((action) => {
              const ActionIcon = action.icon

              return (
                <button
                  key={action.id}
                  type="button"
                  className={`action-tile ${activeAction === action.id ? 'active' : ''}`}
                  onClick={() =>
                    setSelectedActions((currentActions) => ({
                      ...currentActions,
                      [role]: action.id,
                    }))
                  }
                >
                  <ActionIcon size={18} strokeWidth={2.2} />
                  {action.label}
                </button>
              )
            })}
          </div>
        </section>

        {renderActionWorkspace()}

        {role === 'politician' && (
          <section className="reply-panel">
            <div className="reply-panel-header">
              <span className="section-tag">Citizen Replies</span>
              <h2>Reply to citizen problems</h2>
              <p>
                Review reported issues and send a direct response from the politician dashboard.
              </p>
            </div>

            <div className="reply-issue-list">
              {managedIssues.map((issue) => (
                <article key={issue.id} className="reply-card">
                  <div className="reply-card-top">
                    <div>
                      <h3>{issue.title}</h3>
                      <p className="reply-meta">
                        {issue.citizen} · {issue.location}
                      </p>
                    </div>
                    <span className="reply-status">{issue.status}</span>
                  </div>

                  <p className="reply-problem">{issue.problem}</p>

                  <label className="field">
                    <span>Your reply</span>
                    <textarea
                      value={replies[issue.id]}
                      onChange={(event) => handleReplyChange(issue.id, event.target.value)}
                      placeholder="Write your reply to the citizen..."
                      rows="4"
                    />
                  </label>

                  <div className="reply-actions">
                    <button
                      type="button"
                      className="primary-button reply-button"
                      onClick={() => handleReplySubmit(issue.id)}
                    >
                      Send reply
                    </button>
                  </div>

                  {sentReplies[issue.id] && (
                    <div className="sent-reply">
                      <span className="section-tag">Last sent reply</span>
                      <p>{sentReplies[issue.id]}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/dashboard/:role" element={<DashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
