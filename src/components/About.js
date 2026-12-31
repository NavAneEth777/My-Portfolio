import '../static/styles.min.css';

function About() {
    return (
        <>
            <main className="container is-max-desktop" style={{ padding: '1rem' }}>
                <h2 className="title is-2">About Me 👨🏻‍💻</h2>
                <p>
                    I'm <strong>Alluri Navaneeth</strong>, pursuing B.Tech in{' '}
                    <strong>Computer Science &amp; Engineering (Data Science)</strong> at{' '}
                    <strong>SR University</strong> (CGPA <strong>8.78</strong>, graduating 2027). I focus on{' '}
                    <strong>backend systems, distributed services, developer tooling, and reliable test automation</strong>.
                </p>
                <br />
                <p>
                    Across open source, I have <strong>28+ merged pull requests</strong> across 8+ production projects
                    including <strong>Jenkins, Apache Fineract, Mifos, OpenELIS Global, Appium, and OpenAPI Generator</strong>,
                    alongside active backend contributions to{' '}
                    <strong>AWS Powertools, Apple Pkl, NVIDIA garak, Apache Dubbo, Apache NullAway, and Apache Log4j2</strong>.
                </p>
                <hr />
                <div className="box">
                    <h3 className="title is-3">Experience</h3>
                    <div className="box">
                        <h4 className="title is-4">SDET Intern — GoComet</h4>
                        <p><em>Jun 2026 – Present</em></p>
                        <p>
                            Building Playwright + TypeScript end-to-end automation, maintaining CI/CD pipelines and Docker
                            test environments, and debugging production issues across frontend, REST APIs, and databases.
                        </p>
                    </div>
                    <div className="box">
                        <h4 className="title is-4">
                            Founder &amp; Full-Stack Engineer —{' '}
                            <a target="_blank" rel="noreferrer noopener" href="https://dienstservices.com">
                                DienstServices
                            </a>
                        </h4>
                        <p><em>Live Production</em></p>
                        <p>
                            Built and operate a CCTV &amp; fire-safety booking platform (Next.js, PHP/MySQL REST API,
                            installable admin panel, Capacitor Android app, and automated WhatsApp Cloud API workflows).
                        </p>
                    </div>
                    <div className="box">
                        <h4 className="title is-4">Open-Source Contributor — Apache, Jenkins, Mifos, AWS, Apple, NVIDIA</h4>
                        <p><em>28+ Merged PRs · 8+ Organizations</em></p>
                        <p>
                            Authored production fixes and features spanning AST refactoring recipes, HTTP/multipart parsers,
                            Unicode stdlib runtime semantics, atomic crash-safe caching, banking domain precision, and CI coverage pipelines.
                        </p>
                    </div>
                </div>
                <div className="columns">
                    <div className="column">
                        <div className="box">
                            <h3 className="title is-3">Core Skills</h3>
                            <ul>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=java" alt="Java" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Java (Spring Boot, Gradle, Maven)</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=py" alt="Python" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Python (Pytest, FastAPI, scikit-learn, Pandas)</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=ts" alt="TypeScript" width="20" height="20" /><p style={{ marginLeft: '6px' }}>TypeScript &amp; JavaScript (Playwright, Node.js)</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=cpp" alt="C++" width="20" height="20" /><p style={{ marginLeft: '6px' }}>C++ (DSA &amp; Algorithms)</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=react" alt="React" width="20" height="20" /><p style={{ marginLeft: '6px' }}>React &amp; Next.js</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=postgres" alt="PostgreSQL" width="20" height="20" /><p style={{ marginLeft: '6px' }}>PostgreSQL, MySQL &amp; Supabase</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=docker" alt="Docker" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Docker &amp; GitHub Actions CI/CD</p></li>
                            </ul>
                        </div>
                    </div>
                    <div className="column">
                        <div className="box">
                            <h3 className="title is-3">Engineering Focus</h3>
                            <ul>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=aws" alt="AWS" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Cloud &amp; Serverless Backend (AWS)</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=jenkins" alt="Jenkins" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Build Tooling &amp; AST Modernization</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=linux" alt="Systems" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Distributed Systems &amp; Concurrency</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=pytorch" alt="AI/ML" width="20" height="20" /><p style={{ marginLeft: '6px' }}>AI Infrastructure &amp; LLM Security</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=angular" alt="Angular" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Enterprise Web Apps (Angular)</p></li>
                                <li style={{ display: 'flex' }}><img src="https://skillicons.dev/icons?i=git" alt="Git" width="20" height="20" /><p style={{ marginLeft: '6px' }}>Open-Source Collaboration</p></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default About;
