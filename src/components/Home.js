import '../static/styles.min.css';
import '../static/styles.scss';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <>
            <main className="container is-max-desktop" style={{ padding: '1rem' }}>
                <div className="columns">
                    <div className="column">
                        <img
                            src="https://img.freepik.com/premium-photo/3d-render-cartoon-like-man-working-with-laptop_332133-4909.jpg"
                            alt="Navaneeth Alluri"
                        />
                    </div>
                    <div className="column is-flex is-flex-direction-column is-justify-content-flex-end">
                        <h3 className="title is-3">Namasthe! 👋</h3>
                        <div>
                            <p>
                                I'm <strong>Alluri Navaneeth</strong>, a final-year B.Tech CSE (Data Science) student at{' '}
                                <strong>SR University</strong> (CGPA <strong>8.78</strong>, Class of 2027),{' '}
                                <strong>SDET Intern at GoComet</strong>, and founder of{' '}
                                <a target="_blank" rel="noreferrer noopener" href="https://dienstservices.com">
                                    <strong>DienstServices</strong>
                                </a>.
                            </p>
                            <br />
                            <p>
                                I build backend systems, developer tools, and test automation in{' '}
                                <strong>Java, Python, TypeScript, and SQL</strong> — with{' '}
                                <strong>28+ merged open-source PRs</strong> across{' '}
                                <strong>Apache, Jenkins, Appium, Mifos, OpenELIS, OpenAPI Generator</strong>, plus active
                                core backend contributions to{' '}
                                <strong>AWS Powertools, Apple Pkl, and NVIDIA garak</strong>.
                            </p>
                            <br />
                            <p>
                                <Link to="/projects"><strong>View Open-Source &amp; Engineering Work →</strong></Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Home;
