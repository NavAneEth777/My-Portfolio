import '../static/styles.min.css';

const OPEN_SOURCE_HIGHLIGHTS = [
    {
        title: 'Apache Kafka — Exception-Safe Position Validation in Chunked Producer Streams',
        status: 'Open',
        stack: 'Java · Distributed Streaming / Producer Buffer Pool',
        desc: 'Fixed ChunkedByteBufferOutputStream.position(int) in Kafka clients so negative positions and closed streams are rejected and out-of-bounds calls fail before mutating chunk buffer positions.',
        link: 'https://github.com/apache/kafka/pull/24980',
        linkText: 'PR #24980',
    },
    {
        title: 'Apache Iceberg — Immutable TableScan Refinement Fix in RESTTableScan',
        status: 'Open · 40/40 CI Green',
        stack: 'Java · Distributed Table Format / REST Catalog',
        desc: 'Fixed a refinement state leak where RESTTableScan.useRef() and useSnapshot() mutated useSnapshotSchema on the parent scan before delegating to super, corrupting parent branch/tag/snapshot scans on failed or chained refinements.',
        link: 'https://github.com/apache/iceberg/pull/19784',
        linkText: 'PR #19784',
    },
    {
        title: 'AWS Powertools for Lambda (Python) — Stdlib Multipart Parser Migration',
        status: 'Open · CI Green + SonarQube Passed',
        stack: 'Python · HTTP / MIME · AWS Lambda',
        desc: 'Replaced a high-complexity (C16 → A2) custom multipart/form-data parser in OpenAPI validation middleware with lazily imported stdlib email.parser.BytesParser and debug-mode shadow validation against the legacy parser.',
        link: 'https://github.com/aws-powertools/powertools-lambda-python/pull/9157',
        linkText: 'PR #9157',
    },
    {
        title: 'Apple Pkl — Unicode White_Space Runtime Fix in String.trim()',
        status: 'Open',
        stack: 'Java · Language Runtime / Stdlib',
        desc: 'Fixed Pkl stdlib String.trim() mismatch where Java String.strip() skipped Unicode NBSP/NEL characters and trimmed ASCII control separators. Switched to StringUtils.trim() with 1,088 snippet tests verified.',
        link: 'https://github.com/apple/pkl/pull/2100',
        linkText: 'PR #2100',
    },
    {
        title: 'NVIDIA garak — Crash-Safe Atomic Plugin Cache Rebuild & Recovery',
        status: 'Open · DCO Passed',
        stack: 'Python · Systems / Concurrency',
        desc: 'Eliminated in-place file truncation races in PluginCache._build_plugin_cache() using sibling temp files + os.replace() and added automatic startup recovery from corrupt or truncated user cache files.',
        link: 'https://github.com/NVIDIA/garak/pull/2830',
        linkText: 'PR #2830',
    },
    {
        title: 'Jenkins Plugin Modernizer Tool — 6 Merged PRs (OpenRewrite AST & Build)',
        status: 'Merged (6 PRs)',
        stack: 'Java · OpenRewrite AST · Maven',
        desc: 'Fixed metadata state leakage across multi-module aggregator POMs (#2542), YAML AST edits and Dependabot detection (#2504), ChartUtil bytecode/AST detection (#2492), dry-run opt-out fetching (#2242), and stderr logging (#2244).',
        link: 'https://github.com/jenkins-infra/plugin-modernizer-tool/pull/2542',
        linkText: 'Latest Merged PR #2542',
    },
    {
        title: 'Apache Fineract & Back-Office UI — Banking Precision & Transfer Fixes',
        status: 'Merged (3 UI PRs) · 2 Core Java PRs Reviewed LGTM',
        stack: 'Java · Spring Boot · Angular',
        desc: 'Fixed BigDecimal vs float precision bug allowing excess active-loan refunds (FINERACT-3697 / #7646), fromOfficeId transfer template propagation (FINERACT-3806 / #7655), plus 3 merged UI fixes for timezone dates, paging, and client search.',
        link: 'https://github.com/apache/fineract/pull/7646',
        linkText: 'PR #7646',
    },
    {
        title: 'Apache Dubbo, NullAway & Log4j2 — Core Java Systems Fixes',
        status: 'Approved (Dubbo #16858) · Open (NullAway, Log4j2)',
        stack: 'Java · Distributed RPC · Static Analysis',
        desc: 'Fixed adaptive load-balancer in-flight counter drift after retries in Apache Dubbo (#16858, PMC-approved), wildcard lambda receiver crash in Uber/Apache NullAway (#2298), and stale event text on null messages in Log4j2 (#4614).',
        link: 'https://github.com/apache/dubbo/pull/16858',
        linkText: 'Dubbo PR #16858',
    },
    {
        title: 'Appium Android — Monorepo Coverage Pipeline & Device Network Fixes',
        status: 'Merged (2 PRs) · CI Coverage PR #316 Open',
        stack: 'TypeScript · Java / Android · Gradle / JaCoCo',
        desc: 'Merged Wi-Fi & mobile data state fixes in driver-lib (#262, #301) and built zero-dependency TypeScript (node --experimental-test-coverage) + Java/Robolectric (JaCoCo) CI coverage reporting (#316).',
        link: 'https://github.com/appium/appium-android/pull/316',
        linkText: 'PR #316',
    },
    {
        title: 'Mifos Web App & OpenELIS Global — 12+ Merged / Approved PRs',
        status: '9 Merged + 1 Approved (Mifos) · 3 Merged + 2 Approved (OpenELIS)',
        stack: 'Java · Spring · Angular · Playwright',
        desc: 'Delivered banking UI bug fixes, Playwright E2E coverage, and backend reporting/scoping fixes including TAT sorting & lab-section access enforcement in OpenELIS Global (#5957, #5959) and deposit workflows in Mifos (#4961, #4962, #5010).',
        link: 'https://github.com/openMF/web-app/pull/5010',
        linkText: 'Mifos PR #5010',
    },
];

function Projects() {
    return (
        <>
            <main className="container is-max-desktop" style={{ padding: '1rem' }}>
                <h2 className="title is-2">Open-Source &amp; Projects 📈</h2>
                <hr />

                <h3 className="title is-3">Open-Source Contributions (28+ Merged PRs)</h3>
                <div className="section" style={{ paddingTop: '1rem', paddingBottom: '1.5rem' }}>
                    {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
                        <div className="box" key={item.link}>
                            <h4 className="title is-4">
                                <a target="_blank" rel="noreferrer noopener" href={item.link}>
                                    {item.title}
                                </a>
                            </h4>
                            <p style={{ marginBottom: '0.5rem' }}>
                                <strong>{item.status}</strong> · <em>{item.stack}</em>
                            </p>
                            <p>{item.desc}</p>
                            <br />
                            <p>
                                <a target="_blank" rel="noreferrer noopener" href={item.link}>
                                    View on GitHub ({item.linkText}) →
                                </a>
                            </p>
                        </div>
                    ))}
                </div>

                <h3 className="title is-3">Production &amp; Systems Projects</h3>
                <div className="section" style={{ paddingTop: '1rem', paddingBottom: '1.5rem' }}>
                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://dienstservices.com">
                                DienstServices — CCTV &amp; Fire-Safety Service Platform
                            </a>
                        </h4>
                        <p>
                            Live production business platform built with Next.js 16, PHP + MySQL REST backend,
                            installable admin dashboard, Capacitor Android app, and automated WhatsApp Cloud API lead workflows.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li style={{ marginRight: '25px' }}>
                                <a target="_blank" rel="noreferrer noopener" href="https://dienstservices.com">
                                    Live Site
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://route-optimization-system-ten.vercel.app/">
                                Graph Route Optimization System
                            </a>
                        </h4>
                        <p>
                            Full-stack delivery route optimizer with a Java/Spring Boot backend running Dijkstra's shortest
                            path and Kruskal's MST (Union-Find) paired with a React + D3.js interactive graph visualizer.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li style={{ marginRight: '25px' }}>
                                <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/route-optimization-system">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a target="_blank" rel="noreferrer noopener" href="https://route-optimization-system-ten.vercel.app/">
                                    Live Demo
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://smart-autocomplete-search.vercel.app/">
                                Smart Autocomplete Search Engine
                            </a>
                        </h4>
                        <p>
                            Custom Trie + MinHeap Top-K ranking engine with frequency-boosted learning and edit-distance-1
                            typo tolerance, served by a Java backend and debounced React UI.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li style={{ marginRight: '25px' }}>
                                <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/smart-autocomplete-search">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a target="_blank" rel="noreferrer noopener" href="https://smart-autocomplete-search.vercel.app/">
                                    Live Demo
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://pathfinding-visualizer-beta-peach.vercel.app/">
                                Pathfinding Visualizer
                            </a>
                        </h4>
                        <p>
                            Interactive grid visualizer comparing BFS, DFS, Dijkstra, and A* with wall drawing and
                            Recursive Division maze generation in React.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li style={{ marginRight: '25px' }}>
                                <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/pathfinding-visualizer">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a target="_blank" rel="noreferrer noopener" href="https://pathfinding-visualizer-beta-peach.vercel.app/">
                                    Live Demo
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <h3 className="title is-3">Machine Learning &amp; AI Projects</h3>
                <div className="section" style={{ paddingTop: '1rem' }}>
                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/GPU-Accelerated-Machine-Learning-Inference-HPC-">
                                GPU-Accelerated ML Inference (HPC)
                            </a>
                        </h4>
                        <p>
                            High-performance computing benchmarks exploring GPU-accelerated machine learning inference
                            pipelines and throughput optimization.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li>
                                <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/GPU-Accelerated-Machine-Learning-Inference-HPC-">
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/News-Research-Tool-LLM">
                                News Research Tool (LLM)
                            </a>
                        </h4>
                        <p>
                            LLM-powered research tool for ingesting news articles, indexing embeddings, and answering
                            grounded questions with source citations.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li>
                                <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777/News-Research-Tool-LLM">
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="box">
                        <h4 className="title is-4">
                            <a target="_blank" rel="noreferrer noopener" href="https://crop-recommandation-system.onrender.com/">
                                Crop Recommendation System
                            </a>
                        </h4>
                        <p>
                            Random Forest classifier recommending optimal crops from soil NPK, temperature, pH, and
                            rainfall inputs, deployed as a Flask web API.
                        </p>
                        <br />
                        <ul style={{ display: 'flex' }}>
                            <li style={{ marginRight: '25px' }}>
                                <a target="_blank" rel="noreferrer noopener" href="https://github.com/NavAneEth777">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a target="_blank" rel="noreferrer noopener" href="https://crop-recommandation-system.onrender.com/">
                                    Demo Link
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Projects;
