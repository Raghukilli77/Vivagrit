import'../css/Landingpage.css';
// import companytypes from '../data/companytypes';
import {companytypes, howitworksdata} from '../data/companytypes';
import ChartComponent from '../components/ChartComponentcard'
import vivagritIcon from '../assets/vivagrit-icon.svg';
import vivagritLogo from '../assets/vivagrit-logo.svg';

export default function Landingpage() {
    return (
        <div className="landingpage">
            <div className="landingheader">
                <div className="landing-header-inner">
                   <div className="brand-group">
                        <img src={vivagritIcon} alt="Vivagrit icon" className="landing-logo" />
                        <h1 className="landing-title">Vivagrit</h1>
                    </div>
                    <div>
                    <button className="btn login">Log in</button>
                    <button className="btn signup">Sign up</button>
                    </div>
                </div>
            </div>
            <div className="landingcontent">
                <section id="introduction">
                    <div className="introduction1">
                        <p>Pre-interview practice for CSE students</p>
                        <h1 className="landing-quote">From aptitude to offer.</h1>
                        <p>Pick the type of company you are targeting, clear its three rounds, then see your scores and weak areas.</p>
                    </div>
                    <div className="landingbuttons">
                        <button className="btn btn-primary">Start practice interview</button>
                        <button className="btn btn-secondary">See how it works</button>
                    </div>

                    <div className="examplechart">
                        <p>Example Chart</p>
                        <ChartComponent />
                    </div>
                </section>
                <section id="howitworks">
                    <div className="how-it-works">
                        <h2>How It Works</h2>
                        <p>Step-by-step guide to using Vivagrit</p>
                        <div className="how-it-works-cards">
                            {howitworksdata.map((step) => (
                                <div className="how-it-works-card" key={step.id}>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <section id="ChooseCompany">
                    <div className="choose-company">
                        <h2>Choose Your Company</h2>
                        <p>Select the type of company you want to prepare for.</p>
                        <div className="company-cards">
                            {companytypes.map((company) => (
                                <div className="company-card" key={company.id}>
                                    <h3>{company.name}</h3>
                                    <p>Round 1: {company.round1}</p>
                                    <p>Round 2: {company.round2}</p>
                                    <p>Round 3: {company.round3}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
           <div className="footer">
                <div className="footer-brand">
                    <img src={vivagritLogo} alt="Vivagrit logo" className="footer-logo" />
                    <h2>Crack every round.</h2>
                    <p>&copy; 2026 Vivagrit. All rights reserved.</p>
                </div>
                <button className="btn getstarted">Get Started</button>
            </div>
        </div>
    );
}
