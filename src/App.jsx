import './App.css'

const patient = {
  name: 'Maya Johnson',
  initials: 'MJ',
  preferredContact: 'Text message',
  privacyNote: 'Only show appointment details after confirming date of birth.',
  maskedPhone: '(415) ***-0184',
  maskedDateOfBirth: '**/**/1988',
  careSummary: {
    primaryClinic: 'North Bay Primary Care',
    lastVerified: 'Jun 10',
    emergencyContact: 'A. Johnson, (***) ***-4421',
  },
}

const appointments = [
  {
    id: 'apt-1042',
    title: 'Annual wellness visit',
    clinician: 'Dr. Priya Raman',
    clinic: 'North Bay Primary Care',
    date: 'Tue, Jun 16',
    time: '9:30 AM',
    status: 'Confirmed',
  },
  {
    id: 'apt-1088',
    title: 'Lab review follow-up',
    clinician: 'Nurse Lee',
    clinic: 'Telehealth',
    date: 'Fri, Jun 19',
    time: '2:15 PM',
    status: 'Needs Intake',
  },
  {
    id: 'apt-1120',
    title: 'Physical therapy consult',
    clinician: 'Avery Chen, PT',
    clinic: 'Marina Rehab Center',
    date: 'Mon, Jun 23',
    time: '11:00 AM',
    status: 'Reschedule Requested',
  },
]

const intakeItems = [
  { label: 'Confirm current medications', complete: true },
  { label: 'Upload insurance card', complete: true },
  { label: 'Complete symptom questionnaire', complete: false },
]

const appointmentStats = [
  { label: 'Upcoming', value: appointments.length },
  { label: 'Confirmed', value: 1 },
  { label: 'Needs action', value: 2 },
]

function App() {
  const selectedAppointment = getPriorityAppointment(appointments)
  const intakeComplete = intakeItems.every((item) => item.complete)
  const schedulingStatus = intakeComplete
    ? 'Ready to schedule'
    : 'Intake required'

  return (
    <main className="portal-shell">
      <section className="hero-panel" aria-labelledby="portal-title">
        <div>
          <p className="eyebrow">CareSlot patient portal</p>
          <h1 id="portal-title">Appointments for {patient.name}</h1>
          <p className="hero-copy">
            Review upcoming visits, intake tasks, and scheduling requests from a
            single privacy-conscious workspace.
          </p>
        </div>

        <aside className="patient-card" aria-label="Patient privacy summary">
          <div className="avatar" aria-hidden="true">
            {patient.initials}
          </div>
          <div>
            <h2>{patient.name}</h2>
            <p>Preferred contact: {patient.preferredContact}</p>
            <p>Phone: {patient.maskedPhone}</p>
            <p>Date of birth: {patient.maskedDateOfBirth}</p>
          </div>
          <p className="privacy-note">{patient.privacyNote}</p>
        </aside>
      </section>

      <section className="stats-grid" aria-label="Appointment summary">
        {appointmentStats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </article>
        ))}
      </section>

      <div className="content-grid">
        <section className="panel" aria-labelledby="upcoming-title">
          <div className="panel-heading">
            <p className="eyebrow">Schedule</p>
            <h2 id="upcoming-title">Upcoming appointments</h2>
          </div>

          <div className="appointment-list">
            {appointments.map((appointment) => (
              <article className="appointment-card" key={appointment.id}>
                <div>
                  <h3>{appointment.title}</h3>
                  <p>
                    {appointment.date} at {appointment.time}
                  </p>
                  <p>
                    {appointment.clinician} - {appointment.clinic}
                  </p>
                </div>
                <span className={`badge ${getStatusClass(appointment.status)}`}>
                  {appointment.status}
                </span>
              </article>
            ))}
          </div>
        </section>

        <aside className="panel detail-panel" aria-labelledby="detail-title">
          <div className="panel-heading">
            <p className="eyebrow">Priority visit</p>
            <h2 id="detail-title">{selectedAppointment.title}</h2>
          </div>
          <dl className="visit-details">
            <div>
              <dt>Date</dt>
              <dd>{selectedAppointment.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{selectedAppointment.time}</dd>
            </div>
            <div>
              <dt>Care team</dt>
              <dd>{selectedAppointment.clinician}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{selectedAppointment.clinic}</dd>
            </div>
          </dl>

          <section aria-labelledby="intake-title">
            <h3 id="intake-title">Intake checklist</h3>
            <ul className="checklist">
              {intakeItems.map((item) => (
                <li key={item.label}>
                  <span
                    className={item.complete ? 'check complete' : 'check'}
                    aria-hidden="true"
                  >
                    {item.complete ? '✓' : ''}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section className="panel care-summary" aria-labelledby="summary-title">
        <div>
          <p className="eyebrow">Protected care summary</p>
          <h2 id="summary-title">Verified patient context</h2>
          <p>
            Contact and birth date details remain masked until identity is
            confirmed by clinic staff.
          </p>
        </div>

        <dl className="summary-list">
          <div>
            <dt>Primary clinic</dt>
            <dd>{patient.careSummary.primaryClinic}</dd>
          </div>
          <div>
            <dt>Last verified</dt>
            <dd>{patient.careSummary.lastVerified}</dd>
          </div>
          <div>
            <dt>Emergency contact</dt>
            <dd>{patient.careSummary.emergencyContact}</dd>
          </div>
        </dl>
      </section>

      <section className="panel scheduling-panel" aria-labelledby="request-title">
        <div>
          <p className="eyebrow">Request care</p>
          <h2 id="request-title">Scheduling request preview</h2>
          <p>
            Patients can request a new appointment window after intake is
            complete. This preview keeps fields readable without submitting
            data.
          </p>
          <p className={intakeComplete ? 'ready-status ready' : 'ready-status'}>
            {schedulingStatus}
          </p>
        </div>

        <form className="request-form" aria-label="Scheduling request preview">
          <label>
            Visit type
            <input type="text" value="Primary care follow-up" readOnly />
          </label>
          <label>
            Preferred window
            <input type="text" value="Weekday morning" readOnly />
          </label>
          <label>
            Contact method
            <input type="text" value={patient.preferredContact} readOnly />
          </label>
          <button type="button" disabled={!intakeComplete}>
            {intakeComplete ? 'Submit scheduling request' : 'Submit request after intake'}
          </button>
        </form>
      </section>
    </main>
  )
}

function getStatusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

function getPriorityAppointment(appointmentList) {
  return (
    appointmentList.find((appointment) => appointment.status === 'Needs Intake') ||
    appointmentList.find(
      (appointment) => appointment.status === 'Reschedule Requested',
    ) ||
    appointmentList[0]
  )
}

export default App
