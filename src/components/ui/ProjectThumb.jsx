import { useId } from 'react'
import {
  CarFront,
  Search,
  ShoppingBag,
  LayoutDashboard,
  GraduationCap,
  Sparkles,
  Terminal,
  PenLine,
  Type,
  ImagePlus,
  MousePointer2,
  Clock,
  Bell,
  Check,
  Scissors,
} from 'lucide-react'

/**
 * Designed visual placeholders for projects that have no screenshot yet.
 * Replace by setting `image` on a project in src/data/projects.js.
 */
function ParkingVisual() {
  return (
    <div className="pt-window">
      <div className="pt-bar">
        <span className="pt-dots"><i /><i /><i /></span>
        <span className="pt-bar__title">vipspark / dashboard</span>
      </div>
      <div className="pt-parking">
        <div className="pt-parking__side">
          <span className="pt-pill"><LayoutDashboard size={11} /> Overview</span>
          <span className="pt-line" />
          <span className="pt-line pt-line--short" />
          <span className="pt-line" />
          <span className="pt-line pt-line--short" />
        </div>
        <div className="pt-parking__main">
          <div className="pt-parking__head"><span>Occupancy</span><span className="pt-live">LIVE</span></div>
          <div className="pt-spots">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className={`pt-spot ${i % 3 === 0 ? 'pt-spot--busy' : ''}`}>
                <CarFront size={12} />
              </span>
            ))}
          </div>
          <div className="pt-search"><Search size={11} /> search last 4 digits…</div>
        </div>
      </div>
    </div>
  )
}

function MartVisual() {
  return (
    <div className="pt-stage">
      <div className="pt-phone">
        <div className="pt-phone__notch" />
        <div className="pt-phone__head"><ShoppingBag size={14} /> <span>vipsmart</span></div>
        <div className="pt-phone__search"><Search size={11} /> Find nearby shops</div>
        <div className="pt-phone__cats">
          <span className="is-active">All</span><span>Groceries</span><span>Fruits</span>
        </div>
        <div className="pt-product"><span className="pt-product__img" /><span><b>Fresh Market</b><i>Groceries · 1.2 km</i></span></div>
        <div className="pt-product"><span className="pt-product__img pt-product__img--alt" /><span><b>Fruits & Co.</b><i>Fruits · 0.8 km</i></span></div>
        <div className="pt-phone__tab"><i /><i /><i /><i /></div>
      </div>
    </div>
  )
}

function CollegeVisual() {
  return (
    <div className="pt-window">
      <div className="pt-bar">
        <span className="pt-dots"><i /><i /><i /></span>
        <span className="pt-bar__title">ssvjc.edu / home</span>
      </div>
      <div className="pt-site">
        <div className="pt-site__nav"><GraduationCap size={16} /><span className="pt-line pt-line--wide" /><span className="pt-line pt-line--short" /><span className="pt-line pt-line--short" /></div>
        <div className="pt-site__hero">
          <div>
            <span className="pt-site__kicker">WELCOME</span>
            <span className="pt-site__h">Shape your future.</span>
            <span className="pt-line pt-line--wide" />
            <span className="pt-line" />
          </div>
          <span className="pt-site__badge"><GraduationCap size={26} /></span>
        </div>
        <div className="pt-site__cards"><i /><i /><i /></div>
      </div>
    </div>
  )
}

function BeautyVisual() {
  return (
    <div className="pt-beauty">
      <div className="pt-flower" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} style={{ transform: `rotate(${i * 45}deg)` }} />
        ))}
        <i />
      </div>
      <span className="pt-beauty__kicker">BRIDAL STUDIO & BEAUTY PARLOUR</span>
      <strong>LOTUS</strong>
      <span className="pt-beauty__line" />
      <span className="pt-beauty__sub">Women’s Special</span>
      <Sparkles className="pt-beauty__spark" size={14} />
    </div>
  )
}

function PortfolioVisual() {
  return (
    <div className="pt-window pt-window--terminal">
      <div className="pt-bar">
        <span className="pt-dots"><i /><i /><i /></span>
        <span className="pt-bar__title">~/tharun/portfolio</span>
      </div>
      <div className="pt-terminal">
        <div className="pt-terminal__avatar"><span>RT</span><i /></div>
        <div className="pt-terminal__code">
          <p><span className="pt-c1">const</span> developer = {'{'}</p>
          <p>&nbsp;&nbsp;name: <span className="pt-c2">'Rajendran Tharun Kumar'</span>,</p>
          <p>&nbsp;&nbsp;focus: <span className="pt-c2">'full-stack'</span>,</p>
          <p>&nbsp;&nbsp;building: <span className="pt-c3">true</span></p>
          <p>{'}'}</p>
          <p className="pt-caret"><Terminal size={12} /> _</p>
        </div>
      </div>
    </div>
  )
}

function ChartVisual() {
  const gradientId = `ptchart-${useId().replace(/:/g, '')}`
  return (
    <div className="pt-chartapp">
      <div className="pt-chartapp__tools">
        <MousePointer2 size={13} className="is-active" /><PenLine size={13} /><Type size={13} /><ImagePlus size={13} />
      </div>
      <svg className="pt-chart" viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6aa2ff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#6aa2ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[26, 52, 78, 104].map((y) => <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,.08)" />)}
        <path d="M0 104 L34 88 L62 96 L94 60 L126 72 L158 40 L190 52 L224 24 L258 38 L300 12 L300 130 L0 130 Z" fill={`url(#${gradientId})`} />
        <path d="M0 104 L34 88 L62 96 L94 60 L126 72 L158 40 L190 52 L224 24 L258 38 L300 12" fill="none" stroke="#7aa6ff" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="224" cy="24" r="3.5" fill="#a56bff" />
      </svg>
      <span className="pt-chartapp__label">tradelab / workspace</span>
    </div>
  )
}

function OpsVisual() {
  return (
    <div className="pt-window">
      <div className="pt-bar">
        <span className="pt-dots"><i /><i /><i /></span>
        <span className="pt-bar__title">nexusops / incident intelligence</span>
      </div>
      <div className="pt-ops">
        <div className="pt-ops__side">
          <span className="pt-pill"><LayoutDashboard size={11} /> Overview</span>
          <span className="pt-line" />
          <span className="pt-line pt-line--short" />
          <span className="pt-line" />
          <span className="pt-line pt-line--short" />
        </div>
        <div className="pt-ops__main">
          <div className="pt-ops__kpis">
            <span><b>128</b><i>open</i></span>
            <span><b>96%</b><i>SLA met</i></span>
            <span><b>24</b><i>assets</i></span>
          </div>
          <div className="pt-ops__rows">
            <div className="pt-ops__row"><span className="pt-ops__dot" /><span className="pt-ops__label">Incident · VPN outage</span><span className="pt-ops__badge is-high">P1</span></div>
            <div className="pt-ops__row"><span className="pt-ops__dot" /><span className="pt-ops__label">Service request · Laptop</span><span className="pt-ops__badge">P2</span></div>
            <div className="pt-ops__row"><span className="pt-ops__dot" /><span className="pt-ops__label">Change · Access review</span><span className="pt-ops__badge is-ok">P3</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LateVisual() {
  return (
    <div className="pt-window">
      <div className="pt-bar">
        <span className="pt-dots"><i /><i /><i /></span>
        <span className="pt-bar__title">late entry / approvals</span>
      </div>
      <div className="pt-late">
        <div className="pt-late__head">
          <span><Clock size={12} /> Late-entry requests</span>
          <span className="pt-live">PENDING 3</span>
        </div>
        <div className="pt-late__cards">
          <div className="pt-late__card"><span className="pt-late__avatar">A</span><span className="pt-late__who"><b>Aarthi S.</b><i>09:14 AM · awaiting faculty</i></span><span className="pt-late__ok"><Check size={10} /></span></div>
          <div className="pt-late__card"><span className="pt-late__avatar">K</span><span className="pt-late__who"><b>Karthik R.</b><i>09:26 AM · approved</i></span><span className="pt-late__ok"><Check size={10} /></span></div>
          <div className="pt-late__card"><span className="pt-late__avatar">M</span><span className="pt-late__who"><b>Meena V.</b><i>09:38 AM · awaiting HOD</i></span><span className="pt-late__ok"><Check size={10} /></span></div>
        </div>
        <div className="pt-late__foot"><Bell size={10} /> HOD notified · fine calculated</div>
      </div>
    </div>
  )
}

function SalonVisual() {
  return (
    <div className="pt-stage">
      <div className="pt-phone pt-phone--salon">
        <div className="pt-phone__notch" />
        <div className="pt-phone__head"><Scissors size={14} /> <span>VIP Salon Hub</span></div>
        <div className="pt-salon__queue">
          <span className="pt-salon__now"><b>NOW SERVING</b><i>A-014</i></span>
          <span className="pt-salon__wait">~12 min wait</span>
        </div>
        <div className="pt-salon__row"><span className="pt-salon__icon"><Scissors size={9} /></span><span><b>Hair styling</b><i>Queue A-015</i></span><span className="pt-salon__badge">Booked</span></div>
        <div className="pt-salon__row"><span className="pt-salon__icon"><Scissors size={9} /></span><span><b>Bridal makeup</b><i>Queue A-016</i></span><span className="pt-salon__badge">Booked</span></div>
        <div className="pt-salon__row"><span className="pt-salon__icon"><Scissors size={9} /></span><span><b>Facial spa</b><i>Queue A-017</i></span><span className="pt-salon__badge">Booked</span></div>
        <div className="pt-phone__tab"><i /><i /><i /><i /></div>
      </div>
    </div>
  )
}

const visuals = {
  parking: ParkingVisual,
  mart: MartVisual,
  college: CollegeVisual,
  beauty: BeautyVisual,
  portfolio: PortfolioVisual,
  chart: ChartVisual,
  ops: OpsVisual,
  late: LateVisual,
  salon: SalonVisual,
}

export default function ProjectThumb({ visual, image, name }) {
  const Visual = visuals[visual] || ParkingVisual

  return (
    <div className={`project-thumb project-thumb--${visual}`} aria-hidden="true">
      {image ? (
        <img src={image} alt={`${name} preview`} loading="lazy" decoding="async" />
      ) : (
        <Visual />
      )}
    </div>
  )
}
