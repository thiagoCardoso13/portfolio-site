export interface Project {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  image: string;
  live?: string;
  liveLabel?: string;
  repo: string;
  problem: string;
  solution: string[];
  learned: string;
}

export const projects: Project[] = [
  {
    slug: 'lsm-kv',
    title: 'LSM-tree Key-Value Store',
    tagline: 'A database storage engine in Rust, tested by crashing it 119,000 times and flipping every byte of its files.',
    stack: ['Rust', 'LSM tree', 'Write-ahead log', 'Bloom filters', 'Compaction', 'GitHub Actions'],
    image: '/img/lsm-kv.jpg',
    repo: 'https://github.com/thiagoCardoso13/lsm-kv',
    live: 'https://thiagocardoso13.github.io/lsm-kv/',
    liveLabel: 'Read the test report',
    problem:
      'A store that has to survive a crash must never come back with half a write, a lost write or a wrong answer, and it must stay fast as the data grows.',
    solution: [
      'A write-ahead log, an in-memory table, sorted files with bloom filters and a manifest, and leveled compaction that drops deleted keys safely. No dependencies.',
      'Random workloads with reopens and injected crashes, checked against a plain map: 5,000 runs, 2 million operations, no disagreement.',
      'A crash at every failpoint of the write path, a flipped byte at every position of every file, and nine deliberate bugs to check the tests notice.',
      'Benchmarks of the bloom filter, write amplification and the price of syncing every write.',
    ],
    learned:
      'The first run of the deliberate-bug check missed one bug, because no test could crash in the gap between two steps. Adding a crash point there caught it. Bloom filters made lookups of missing keys about 50 times faster.',
  },
  {
    slug: 'flight-computer',
    title: 'Rocket Flight Computer',
    tagline: 'C++ code that reads a barometer and an accelerometer and decides when a hobby rocket opens its parachutes.',
    stack: ['C++17', 'Embedded (Cortex-M4 build)', 'Kalman filter', 'CMake', 'AddressSanitizer', 'GitHub Actions'],
    image: '/img/flight-computer.jpg',
    repo: 'https://github.com/thiagoCardoso13/flight-computer',
    live: 'https://thiagocardoso13.github.io/flight-computer/',
    liveLabel: 'Read the test report',
    problem:
      'A parachute that opens late, early or not at all can destroy a rocket, and the sensors that decide it can spike, freeze or die in flight.',
    solution: [
      'A flight core with no heap, no exceptions and no RTTI, compiled in CI for a microcontroller.',
      'A Kalman filter fuses acceleration and pressure; a state machine with lockouts and a backup timer commands the two parachutes.',
      'A closed-loop simulator injects 11 kinds of sensor fault: a missed command shows up as a hard landing.',
      'Replay of 12 real flight logs, with pass criteria committed before the first run.',
    ],
    learned:
      'The first run on unseen random seeds found two bugs the development seeds had missed. After fixing them, 12,000 of 12,000 simulated flights are safe and 11 of 12 real logs pass; one opens the drogue 1.5 s early. It has never flown on hardware.',
  },
  {
    slug: 'live-whiteboard',
    title: 'Live Whiteboard',
    tagline: 'A whiteboard several people edit at once, that keeps working offline and merges the changes afterwards.',
    stack: ['TypeScript', 'React', 'WebSockets', 'Yjs (CRDT)', 'Node.js', 'Playwright', 'Docker', 'GitHub Actions'],
    image: '/img/live-whiteboard.jpg',
    repo: 'https://github.com/thiagoCardoso13/live-whiteboard',
    live: 'https://live-whiteboard-gkgl.onrender.com',
    liveLabel: 'Try the whiteboard',
    problem:
      'When two people edit the same thing, one usually overwrites the other, and losing the connection means losing work.',
    solution: [
      'The board is a CRDT: each shape and each field merges on its own, and two people typing in one note are merged character by character.',
      'My own WebSocket server speaks the Yjs sync protocol, with limits on message size, rate, board size and room size.',
      'Every browser keeps a copy, so edits made offline merge on reconnect and a restarted server gets the board back without a database.',
      'Undo reverts only your own changes. Browser tests drive two people at once.',
    ],
    learned:
      'With up to 30 people on one board, the 99th percentile from one change to another copy stayed under 10 ms, with server and clients on one machine, so the network is not included. Merging never fails, but two people moving the same shape still end with only one position.',
  },
  {
    slug: 'elche-trains-ios',
    title: 'Elche Trains for iOS',
    tagline: 'A SwiftUI app and Home Screen widget with the next trains from Elche to Alicante, delays and a time-to-leave reminder.',
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'WidgetKit', 'XCTest', 'GitHub Actions'],
    image: '/img/elche-trains-ios.jpg',
    repo: 'https://github.com/thiagoCardoso13/elche-trains-ios',
    problem:
      'I wanted the same train app on iOS without a Mac that could run Xcode, and without keeping a second copy of the timetable pipeline.',
    solution: [
      'A Swift package holds the timetable, delay and alert logic with 19 unit tests, separate from the SwiftUI app and the widget.',
      'The app reuses the timetable the Android repository updates every week, works offline and reads Renfe real-time feeds while it is open.',
      'GitHub Actions builds it, runs a UI test on an iPhone simulator with a fixed clock, and keeps the screen recording and screenshots.',
      'Tried on the simulator, not on a physical iPhone, and not on the App Store. The widget shows timetable times only.',
    ],
    learned:
      'SwiftUI, SwiftData and WidgetKit, Swift 6 concurrency, and getting evidence from a simulator I could only reach through CI.',
  },
  {
    slug: 'feature-flags',
    title: 'Feature Flag Service',
    tagline: 'Switch a feature on for a share of users, or off for everyone, in milliseconds and without a deploy.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
    image: '/img/feature-flags.jpg',
    repo: 'https://github.com/thiagoCardoso13/feature-flags',
    live: 'https://feature-flags-fdxb.onrender.com',
    liveLabel: 'Try the dashboard',
    problem:
      'Releasing a risky change to everyone at once means a bad release hurts everyone, and undoing it means another deploy.',
    solution: [
      'A service with an API and a dashboard, plus a Java SDK that evaluates flags in memory and receives changes as they are saved.',
      'Targeting rules on user attributes, then a percentage rollout that is sticky: raising it from 10% to 20% keeps everyone who already had the feature.',
      'The server and the SDK run the same evaluator, edits carry a version so two people cannot overwrite each other, and every change is in an audit log.',
    ],
    learned:
      'A saved change reached the SDK in 4 ms at the median and under 7 ms at the 99th percentile, measured on one machine, and an evaluation costs about 0.1 microseconds. If the server is unreachable the SDK keeps its last rules, which can be stale: that is the price of never blocking the application.',
  },
  {
    slug: 'event-sourced-ledger',
    title: 'Event-Sourced Bank Ledger',
    tagline: 'A bank ledger built with event sourcing and CQRS, where the price of each consistency choice is measured.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Event sourcing', 'CQRS', 'Docker', 'GitHub Actions'],
    image: '/img/event-sourced-ledger.jpg',
    repo: 'https://github.com/thiagoCardoso13/event-sourced-ledger',
    live: 'https://thiagocardoso13.github.io/event-sourced-ledger/',
    liveLabel: 'Read the report',
    problem:
      'With event sourcing the balances are a copy built from the events, and that copy can be wrong without raising any error.',
    solution: [
      'Append-only events in PostgreSQL, atomic transfers, idempotent commands, snapshots, and a read model that can be rebuilt while it is being read.',
      'A test reproduces the lost event of a naive projector, and an audit that replays every event compares the result with the read model.',
      'A script measures what each protection costs, on a fresh database for every run.',
    ],
    learned:
      'Without the ordering lock, three load runs ended with 21, 37 and 16 wrong accounts out of 200. The lock fixed it and cut write throughput with 32 clients to about a third. On a busy account, a lock per account took failed requests from 376 in 10,000 to none.',
  },
  {
    slug: 'job-queue',
    title: 'Job Queue on PostgreSQL',
    tagline: 'A job queue written in Go whose delivery guarantees are tested by killing its workers and its database.',
    stack: ['Go', 'PostgreSQL', 'Concurrency', 'Fault injection', 'Docker', 'GitHub Actions'],
    image: '/img/job-queue.jpg',
    repo: 'https://github.com/thiagoCardoso13/job-queue',
    live: 'https://thiagocardoso13.github.io/job-queue/',
    liveLabel: 'Read the report',
    problem:
      'Every job queue promises not to lose work. The promise matters when a worker dies halfway through a job, freezes for longer than its lease or the database goes away.',
    solution: [
      'Claims with FOR UPDATE SKIP LOCKED, leases with heartbeats and fencing tokens, retries with backoff, dead letters and a completion call that commits the job together with its database writes.',
      'A harness kills and freezes workers and kills PostgreSQL while 50,000 jobs run, then checks every job and every effect. The protocol was committed first and the final run happened once.',
      'Before that run the checker was shown to fail on a deliberately broken build.',
    ],
    learned:
      'With 56 workers killed, 34 frozen and 5 database crashes, no job was lost and no effect committed with its job was duplicated, but 189 jobs that wrote outside that transaction did it more than once. Exactly once stops at the edge of the database.',
  },
  {
    slug: 'rocket-flight-sim',
    title: 'Rocket Flight Simulator',
    tagline: 'A Rust flight simulator checked against real rocket flight logs, with its error measured on flights it never saw.',
    stack: ['Rust', 'Numerical simulation', 'Aerospace', 'Open data', 'GitHub Actions'],
    image: '/img/rocket-flight-sim.jpg',
    repo: 'https://github.com/thiagoCardoso13/rocket-flight-sim',
    live: 'https://thiagocardoso13.github.io/rocket-flight-sim/',
    liveLabel: 'Read the report',
    problem:
      'A simulator is easy to make look right. The hard part is saying how wrong it is: with what data, against which baseline, and on flights that played no part in tuning it.',
    solution: [
      'A 1D flight model in Rust with thrust curves, ISA atmosphere, variable mass and RK4, tested against closed-form solutions before it ever met a real flight.',
      'Barometer logs from university rocket flights and motor curves from ThrustCurve.org, downloaded at run time because the data page states no licence. The protocol and the split were committed before any comparison.',
      'One drag scale fitted on five flights, checked on two, then a final test on six untouched flights, run once with a command that refuses to run again.',
    ],
    learned:
      'On the final six flights apogee was off by 11% on average against 19% for a constant drag coefficient, and the error belonged to the rocket, not the flight: all four flights of one rocket missed low. I also tested whether wind could explain the error and decided not to build a 3D model, with the evidence in the repository.',
  },
  {
    slug: 'rent-price-model',
    title: 'Catalonia Rent Forecast',
    tagline: 'Forecasts next quarter\'s average rent per municipality from open data, and tests itself on quarters it never saw.',
    stack: ['Python', 'scikit-learn', 'DVC', 'MLflow', 'FastAPI', 'Docker'],
    image: '/img/rent-price-model.jpg',
    repo: 'https://github.com/thiagoCardoso13/rent-price-model',
    live: 'https://thiagocardoso13.github.io/rent-price-model/',
    liveLabel: 'Read the report',
    problem:
      'The open rent data for Catalonia has no property features and hides every municipality with fewer than 10 new contracts. A forecast has to be honest about that, and about how little it can improve on simply repeating the last value.',
    solution: [
      'A DVC pipeline downloads the Incasòl deposit register, builds a quarterly panel and backtests every model without letting it see the target quarter; the final test period is blocked in code until one single run.',
      'Twenty-four variants logged to MLflow, from two baselines to a hand-built shrinkage model and gradient boosting. The simplest model that held up was kept.',
      'A FastAPI service in a container returns the next-quarter rent with an 80% interval and a warning for small municipalities.',
    ],
    learned:
      'On four held-out quarters the chosen model cut the error by 18% against repeating the last rent, almost all of it in small municipalities. Gradient boosting tied it within noise, I tightened my own selection rule after the first run, and the backtest intervals under-covered: all written in the report.',
  },
  {
    slug: 'chaos-lab',
    title: 'Chaos Lab',
    tagline: 'Breaks a Kafka order system on purpose, under load, and checks the databases afterwards.',
    stack: ['Python', 'k6', 'Toxiproxy', 'Docker', 'Kafka', 'PostgreSQL'],
    image: '/img/chaos-lab.jpg',
    repo: 'https://github.com/thiagoCardoso13/chaos-lab',
    live: 'https://thiagocardoso13.github.io/chaos-lab/',
    liveLabel: 'Read the report',
    problem:
      'A README can promise that a system survives a broker outage or a crash. Until someone breaks it under load and counts the orders, it is only a claim.',
    solution: [
      'Fourteen experiments, each a TOML file with a hypothesis, constant k6 load, timed faults (Toxiproxy for the network, Docker for processes) and expectations written before the run.',
      'Checks read the three databases directly: no accepted order lost, one payment and one notification per order, nothing stuck, dead letters, time to recover.',
      'A static report with a timeline chart per experiment; a rejected hypothesis is published as a finding.',
    ],
    learned:
      'Thirteen hypotheses held, including a crash that published four events twice. The one that failed was a slow database: with 200 ms of latency the API had no backpressure and p95 went from 7 ms to 9.6 s.',
  },
  {
    slug: 'pr-review-agent',
    title: 'PR Review Agent',
    tagline: 'An LLM reviewer for pull requests, with a benchmark of how useful its comments are.',
    stack: ['Python', 'Gemini', 'GitHub Actions', 'GitHub API', 'pytest'],
    image: '/img/pr-review-agent.jpg',
    repo: 'https://github.com/thiagoCardoso13/pr-review-agent',
    problem:
      'A bot that comments on every pull request is easy to build and easy to ignore. The question is how many of its comments are worth reading.',
    solution: [
      'A command line tool and GitHub Action that sends a diff to a model, drops comments pointing outside it and posts a review that never approves or blocks.',
      'A benchmark of 30 diffs, 20 with a planted bug and 10 clean, measuring bugs caught, precision and noise for three prompting strategies on two models.',
      'Model answers are recorded, and CI replays them to check that the published numbers reproduce.',
    ],
    learned:
      'On the noisier model, plain prompting wrote one comment per clean diff, often about blank lines. Asking only for real defects and adding a verify pass cut that to 0.2. With 30 cases the intervals are wide.',
  },
  {
    slug: 'gitops-platform',
    title: 'GitOps Platform',
    tagline: 'One command builds a Kubernetes cluster from code; from then on Git decides what runs.',
    stack: ['Terraform', 'Kubernetes', 'Argo CD', 'Traefik', 'k6', 'GitHub Actions'],
    image: '/img/gitops-platform.jpg',
    repo: 'https://github.com/thiagoCardoso13/gitops-platform',
    problem:
      'A cluster that deploys an app once proves little. What matters is what happens on the next release, on a change made by hand and on a broken version.',
    solution: [
      'Terraform creates a local cluster, Argo CD and the secrets. Argo CD then deploys a URL shortener with PostgreSQL and Redis into staging and prod from Git, with non-root containers and network policies.',
      'Scripted scenarios, rerun in CI on a cluster built from nothing, measure the behaviour: changes made by hand are undone, a crashing release leaves the old pods serving, and git revert restores it.',
      'Releasing is a pull request that changes an image tag. No pipeline holds cluster credentials.',
    ],
    learned:
      'Graceful shutdown in the app is not enough for a clean rolling update. Without a 5-second pause before stopping, 1,209 of 39,466 requests failed across 10 updates; with it, none of 40,006.',
  },
  {
    slug: 'satellite-passes',
    title: 'Satellite Passes',
    tagline: 'When will a satellite fly over you? Pass predictions from public orbital data, with measured accuracy.',
    stack: ['Python', 'SGP4', 'NumPy', 'FastAPI', 'Docker', 'GitHub Actions'],
    image: '/img/satellite-passes.jpg',
    live: 'https://satellite-passes.onrender.com',
    repo: 'https://github.com/thiagoCardoso13/satellite-passes',
    problem:
      'Predicting a satellite pass is easy to demo and hard to trust: a wrong reference frame or a missed grazing pass still produces a convincing table. The accuracy has to be measured.',
    solution: [
      'Orbital elements come from CelesTrak in OMM format, cached and shown with their age. SGP4 propagation comes from the standard library for it; frame conversion, look angles, the search for rise, highest point and set, and the Earth shadow test are my own code.',
      'A web page lists the next passes for any location, draws each one across the sky and shows the ground track on a map. Visible passes are the ones where the satellite is sunlit while your sky is dark.',
      'The pass search is compared with Skyfield, an independent implementation: 8,913 passes across 171 satellites and four places, none missed and none extra, with rise and set times within half a second.',
    ],
    learned:
      'My code was never the weak point: the data is. Compared with the ISS ephemeris NASA publishes, a prediction was off by about 2 seconds with fresh elements and about 30 seconds with ten-day-old ones.',
  },
  {
    slug: 'shortlink',
    title: 'Shortlink',
    tagline: 'A URL shortener in Go with a Redis cache, rate limiting and benchmarks you can rerun.',
    stack: ['Go', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
    image: '/img/shortlink.jpg',
    repo: 'https://github.com/thiagoCardoso13/shortlink',
    problem:
      'A shortener is easy to write and easy to get wrong: hot keys, cache stampedes, writes on the redirect path, abuse of the create endpoint. The interesting question is how much the cache really buys, and the answer should be something anyone can measure.',
    solution: [
      'A small Go service on the standard library: random base62 codes or custom aliases, expiry, delete tokens stored only as hashes, 302 redirects. The redirect path goes through a cache with three interchangeable backends (none, a sharded in-process LRU, Redis), negative caching for unknown codes and request coalescing, so a cold popular link costs one database read, not hundreds.',
      'Rate limiting is a token bucket per client IP, in memory or as a single Lua script in Redis so several instances share one budget. Clicks are counted in memory and written to PostgreSQL in one batched statement per second, so the redirect never waits on a write.',
      'A load generator replays Zipf-distributed traffic against six configurations, with the database next to the app and 5 ms away through a delay proxy. Results, raw runs and the script that produced them are in the repository.',
    ],
    learned:
      'With the database on the same machine, Redis bought nothing: a primary-key lookup costs about what a Redis read costs. With the database 5 ms away the same cache took the service from about 4,900 to over 120,000 requests per second. And an integration test caught a race my unit tests missed: 300 concurrent requests for one cold link caused two database reads instead of one.',
  },
  {
    slug: 'llm-eval-harness',
    title: 'LLM Evaluation Harness',
    tagline: 'Tests for prompts: run them against datasets, compare two versions with statistics and fail the build on a real regression.',
    stack: ['Python', 'SQLite', 'Gemini API', 'pytest', 'GitHub Actions', 'GitHub Pages'],
    image: '/img/llm-eval-harness.jpg',
    live: 'https://thiagocardoso13.github.io/llm-eval-harness/',
    liveLabel: 'Read the report',
    repo: 'https://github.com/thiagoCardoso13/llm-eval-harness',
    problem:
      'Changing a prompt or a model feels like an improvement until it silently breaks something. Two questions matter: did it get worse, and is that difference real or just noise on a small dataset?',
    solution: [
      'A small framework that runs a prompt against a model on a hand-labelled dataset, scores every answer (exact match, numbers, JSON fields, verifiable constraints, or a judge model with a rubric) and stores the runs in SQLite. Providers are Gemini and any OpenAI-compatible server, tested against a local fake server.',
      'Two runs are compared case by case with McNemar\'s exact test and a bootstrap interval, so one flipped answer never fails the build and a real drop does. A case tagged critical fails the gate on its own. A missing or errored answer makes the comparison invalid instead of counting as wrong.',
      'Every model answer from the real runs is committed, so CI re-scores everything with no key and no network, and the published report must match what the replay produces.',
    ],
    learned:
      'On 36 cases, going from 100% to 94% is two answers, and the tool says it is not significant, which is the honest reading: my few-shot prompt did not beat the plain one. And the judge model ran out of free quota halfway, which is why errors need their own verdict.',
  },
  {
    slug: 'observability-stack',
    title: 'Observability Stack',
    tagline: 'Metrics, traces and logs for a real Spring Boot API, with SLO burn-rate alerts and one-command fault injection.',
    stack: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Loki', 'Tempo', 'Alertmanager', 'Docker Compose', 'k6', 'Python', 'GitHub Actions'],
    image: '/img/observability-stack.jpg',
    repo: 'https://github.com/thiagoCardoso13/observability-stack',
    problem:
      'A service that seems fine is not the same as one that is fine. When a database slows down, the team needs to know whether users are hurting, where the time goes and what the code said, within minutes and without guessing.',
    solution: [
      'I instrumented my own Space Booking API without changing a line of its code: the OpenTelemetry Java agent is attached at start-up, and everything flows through a collector to Prometheus, Tempo and Loki. In Grafana a dot on the latency heatmap opens the trace of that request, and the trace links to its log lines.',
      'Two SLOs, availability and latency, are defined in one YAML file. A generator turns them into recording rules and multi-window, multi-burn-rate alerts, so a one-minute blip does not page anyone and a real outage does. promtool unit tests prove each alert with synthetic series, and CI fails if the generated rules or the dashboards differ from their sources.',
      'Toxiproxy sits between the app and PostgreSQL, so a script can add latency or cut the database. One verification script, run in CI, cuts the database for real and checks that the page fires about four minutes later, reaches Alertmanager and the webhook, and that failed requests show up as error traces.',
    ],
    learned:
      'My own alert rules had a hole: a service that never failed has no 5xx series, so zero errors turned into no data and the alerts would have stayed silent. A unit test with no errors found it. Alerts need tests that include the quiet case.',
  },
  {
    slug: 'telemetry-anomaly-detector',
    title: 'Telemetry Anomaly Detector',
    tagline: 'Streaming anomaly detection on Kafka for simulated test-bench telemetry, scored against labelled ground truth.',
    stack: ['Python', 'Apache Kafka', 'NumPy', 'SciPy', 'FastAPI', 'SQLite', 'Streamlit', 'Docker', 'GitHub Actions'],
    image: '/img/telemetry-anomaly-detector.jpg',
    live: 'https://telemetry-anomaly-detector.streamlit.app/',
    liveLabel: 'Try the demo',
    repo: 'https://github.com/thiagoCardoso13/telemetry-anomaly-detector',
    problem:
      'Fixed alarm limits catch a value that crosses a line but miss a sensor that freezes, a slow drift, a noise burst or a level shift inside the limits. I wanted a detector that finds those as they happen, and a way to measure honestly how well it does.',
    solution: [
      'Each sensor gets a digital twin, a first-order lag driven by the commanded throttle. The measurement minus the twin is whitened and read by four streaming detectors (spike, CUSUM, flatline, noise), so the legitimate throttle steps in every run raise no alarm. The twin never reads past measurements, so a drift cannot be absorbed by the model.',
      'A simulator generates runs with five labelled anomaly types, and each run is a slightly different unit, so the twin is never exact. Thresholds were tuned on training seeds; a held-out set was run once, after freezing them: 98% recall and 100% precision, against 33% and 92% recall for fixed limits and a rolling z-score, which flags every setpoint step.',
      'On Kafka the detector keeps one small state per bench, commits input offsets only after its results are on the broker, and publishes events with deterministic ids so the alert sink drops duplicates. Bad frames go to a dead-letter topic with their position; a restart or a gap resets the twin without false alarms.',
      'Unit tests cover the simulator, calibration, detectors, scoring and the app; integration tests run a real broker for restart without loss, dead letters, two benches and the path to the HTTP API. A Streamlit dashboard replays runs and lets you inject an anomaly.',
    ],
    learned:
      'A model of the process beats a smarter detector on raw values, and an honest evaluation matters more than a high score: the data is synthetic and the twin matches the simulator, so I wrote down what that flatters, and a calibration error I could not remove, instead of tuning it away.',
  },
  {
    slug: 'padel-booking',
    title: 'Padel Booking',
    tagline: 'Court booking for a padel club: 90-minute slots, peak pricing, 10-minute holds, and open matches that fill up to four players.',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Playwright', 'GitHub Actions'],
    image: '/img/padel-booking.jpg',
    live: 'https://padel-booking-dusky.vercel.app',
    liveLabel: 'Try the demo',
    repo: 'https://github.com/thiagoCardoso13/padel-booking',
    problem:
      'Two people must never get the same court, a held slot must not block it forever, and a half-empty match must free its court on time. I wanted to see how far I could push those rules into the database and the domain model, my first project in C# and .NET.',
    solution: [
      'A pure domain core (no dependencies) holds the rules: slots that follow club time through daylight-saving nights, peak pricing, a 24-hour cancellation policy, a 10-minute hold, and open matches with a level range and an automatic release 12 hours before the start.',
      'PostgreSQL enforces the hard rule: an exclusion constraint makes overlapping bookings on a court impossible. A stress test with concurrent requests found a deadlock in that constraint, so writers now take a lock per court; the constraint stays as a backstop and the test stays in the suite.',
      'Holds need no scheduler: reads treat a lapsed hold as free, and a background worker only tidies the stored state, sends reminders and retries mail through an outbox table, so a message is never lost and never sent for something that did not happen.',
      'The React app has a court grid by day, a hold countdown, a matches board filtered by level and an owner agenda. Sign-in uses JWT with hashed passwords, rate limiting, and ownership checks (another player\'s booking looks like a missing one).',
      '215 automated tests: domain rules, a real PostgreSQL in Docker for persistence and the API (including a 30-way race for one slot), the web app, and 8 Playwright journeys against the production Docker image. Deployed on Neon, Render and Vercel, all free tiers.',
    ],
    learned:
      'Put the rule that must never break in the database, then prove it with a race test; a stress test found a bug that no reading of the code did. Also: say what you did not build (price editing, blocking a court) as plainly as what you did.',
  },
  {
    slug: 'open-prices-spain',
    title: 'Open Prices Spain',
    tagline: 'A data quality and coverage report on crowdsourced grocery prices in Spain: what the data can support, what it cannot, and where one more price helps most.',
    stack: ['Python', 'Next.js', 'TypeScript', 'Open Food Facts API', 'Vercel', 'GitHub Actions'],
    image: '/img/open-prices-spain.jpg',
    live: 'https://open-prices-spain.vercel.app',
    liveLabel: 'Open the report',
    repo: 'https://github.com/thiagoCardoso13/open-prices-spain',
    problem:
      'I set out to track supermarket price history, but supermarket sites forbid scraping, and the open crowdsourced source turned out to hold only 1,220 prices for Spain. The useful question became what that data can actually support.',
    solution: [
      'A polite client reads every Spanish record of Open Prices with a User-Agent, pauses between pages, retries transient errors and stops if a record is from another country. That check exists because the API silently ignores a wrongly named filter: my first count of 353,000 Spanish prices was the worldwide total.',
      'A pure Python core parses each record, merges chain banners, derives the province from the postcode, computes unit prices per kilo or litre, and flags quality problems such as prices not in euros, category prices with no product, missing package sizes and unit-price outliers.',
      'The report shows that 832 of 1,220 records can be used to compare unit prices, that only 7 products have three observations (so a price history is impossible), that 13 products appear in more than one chain, and that Barcelona holds about 40% of the records.',
      'A weekly GitHub Action rebuilds a small JSON snapshot and commits it only if it changed, and Vercel redeploys from it. No database and no secrets. The page is server-rendered, has light and dark themes, and each chart has a table view.',
      '96 automated tests cover the parsing, the flags, the report figures, the client against a fake API, and the committed snapshot. The README keeps the history of the idea, including the dead ends.',
    ],
    learned:
      'Check a number before building on it, let the data decide the scope instead of the other way round, and write down what a dataset cannot support as clearly as what it can.',
  },
  {
    slug: 'salon-booking',
    title: 'Salon Booking',
    tagline: 'Online booking for a small salon or clinic: clients pick a free time, the owner runs the agenda, and reminders go out the day before.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL (Neon)', 'Drizzle ORM', 'Zod', 'Playwright', 'Vercel', 'GitHub Actions'],
    image: '/img/salon-booking.jpg',
    live: 'https://salon-booking-gamma-blond.vercel.app',
    liveLabel: 'Try the booking page',
    repo: 'https://github.com/thiagoCardoso13/salon-booking',
    problem:
      'Bookings by phone and message overlap, and a small business loses time and customers to double bookings and no-shows. Free times depend on who is working, how long the service takes, breaks, days off and daylight saving.',
    solution: [
      'A pure availability module computes free times from working hours, breaks, days off, service length and a rest buffer. It is tested on the days the clocks change, and a lint rule stops it from importing a framework or a database.',
      'Two people can never get the same slot: the code checks it, and the database refuses overlaps with an exclusion constraint. A test fires 10 simultaneous requests for one slot over parallel connections and exactly one wins.',
      'The owner area has the day and week agenda, moving and cancelling bookings, services, team, weekly hours and days off. It sits behind a signed, expiring cookie that every page and every server action checks, with a login throttle.',
      'A confirmation email goes out after each booking and a daily cron sends the reminder the day before. Each reminder is claimed with one atomic update, so it is sent once, and a failed send is retried.',
      '141 automated tests plus 7 end-to-end tests with Playwright against the production build and a real Postgres. The same store contract runs on three implementations: in memory, PGlite and Postgres. The owner area is not public, so it is shown in a recording on GitHub.',
    ],
    learned:
      'Modelling time carefully (UTC, time zones, daylight saving), letting the database enforce the rule that matters, and testing the same behaviour against the real service instead of a stand-in.',
  },
  {
    slug: 'deadline-reminder-bot',
    title: 'Deadline Reminder Bot',
    tagline: 'A Telegram bot that remembers paperwork deadlines in Spain and messages you before they arrive, in English, Spanish or Portuguese.',
    stack: ['Python', 'Telegram Bot API', 'Vercel Functions', 'Turso (libSQL)', 'SQLite', 'GitHub Actions'],
    image: '/img/deadline-reminder.jpg',
    live: 'https://t.me/deadline_reminder_es_bot',
    liveLabel: 'Open the bot on Telegram',
    repo: 'https://github.com/thiagoCardoso13/deadline-reminder-bot',
    problem:
      'NIE, residence card renewals and appointments each have their own dates, and missing one costs weeks. A reminder has to arrive once, on time, and without keeping more personal data than it needs.',
    solution: [
      'Commands such as /add 2027-03-15 NIE renewal, with dates in ISO or day-first format, a list with the days left, and custom reminder days per deadline.',
      'A daily job decides what is due: nothing fires the moment you save, missed days are covered by one message, overdue items get one notice, and a failed delivery is retried the next run.',
      'Telegram retries webhooks, so every update is claimed once and a retry never repeats a command. Both endpoints check a secret before touching the database or the bot token.',
      'Runs on free plans: Vercel functions and a daily cron, with a Turso database. It stores only the chat id, the language and what you type, and /forget erases it.',
      '93 automated tests with no token and no network. Two problems only showed up in production, and the plan records both: dependencies are read from pyproject.toml, and Turso refuses PRAGMA writes.',
    ],
    learned:
      'Webhooks and idempotency, serverless limits, and checking against the real service instead of trusting the tests alone.',
  },
  {
    slug: 'elche-trains',
    title: 'Elche Trains',
    tagline: 'An Android app that shows the next trains from Elche to Alicante, whether they are late and when to leave.',
    stack: ['Kotlin', 'Jetpack Compose', 'Android', 'Renfe open data', 'GTFS-Realtime', 'GitHub Actions'],
    image: '/img/elche-trains.jpg',
    live: 'https://github.com/thiagoCardoso13/elche-trains/releases/latest',
    liveLabel: 'Download the APK',
    repo: 'https://github.com/thiagoCardoso13/elche-trains',
    problem:
      'The national timetable is far too big for a phone, it only covers about a month, and a real-time feed that says nothing about a train does not mean the train is on time.',
    solution: [
      'A weekly GitHub Actions job reduces the national feed (about 309 MB unzipped) to line C1, a file of 93 kB that the app keeps for offline use and updates once a day.',
      'Departures between four stations, favourite routes and a reminder to leave that survives a restart.',
      'Delays, cancellations and notices from Renfe when reported; old delays are ignored and a train missing from the feed is not shown as on time.',
      'A signed APK of 1.1 MB, published in GitHub Releases, with 30 automated tests of the logic. The screens were checked by hand on an emulator.',
    ],
    learned:
      'Android background work and permissions, and showing only what the data really says.',
  },
  {
    slug: 'costa-blanca-tourism',
    title: 'Costa Blanca Tourism',
    tagline: 'Who stays in the hotels of the Costa Blanca and how that has changed, from official figures that refresh themselves.',
    stack: ['Python', 'pandas', 'Streamlit', 'Altair', 'INE open data', 'GitHub Actions'],
    image: '/img/costa-blanca.jpg',
    live: 'https://thiagocardoso13-costa-blanca-tourism-app-nobtcf.streamlit.app/',
    repo: 'https://github.com/thiagoCardoso13/costa-blanca-tourism',
    problem:
      'Official tourism figures are published as separate series, with provisional values and a 2020 closure that turns careless year-on-year comparisons into nonsense.',
    solution: [
      'A weekly GitHub Actions job downloads 16 series from the Spanish statistics institute (INE) and commits them only when a figure changes; an update that would lose stored months is refused.',
      'Checks stop on impossible values, the closure months are left out, only months that both years have are compared and occupancy rates are never added up.',
      'January to October 2026 against 2019: overnight stays up 6.5%, with guests living abroad up 26.3% and residents of Spain down 15.1% (provisional figures, hotels only).',
      'A Streamlit dashboard with 33 automated tests. Figures on international tourists and spending are labelled as being for the whole Comunitat Valenciana.',
    ],
    learned:
      'Deciding what can honestly be compared before drawing it, and testing the start of a new year before it happens: that test found a bug.',
  },
  {
    slug: 'kafka-order-services',
    title: 'Kafka Order Services',
    tagline: 'Three Java services that take an order, charge it and notify the customer through Kafka events, and cope when something fails.',
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'PostgreSQL', 'Docker Compose', 'Testcontainers', 'GitHub Actions'],
    image: '/img/kafka-orders.jpg',
    repo: 'https://github.com/thiagoCardoso13/kafka-order-services',
    problem:
      'Services that talk through events fail in their own ways: the broker is down when an order arrives, the same event is delivered twice, or one bad message blocks the queue.',
    solution: [
      'Order, payment and notification services, each with its own database, that never call each other. Payments and e-mails are simulated.',
      'A transactional outbox keeps accepting orders while Kafka is down and sends their events later.',
      'Delivery is at least once, so consumers are idempotent: a repeated event gives one payment and one notification.',
      'Failed messages are retried with growing delays and then kept in dead-letter topics.',
      '35 automated tests against real Kafka and PostgreSQL containers, including end-to-end runs with a service down. It runs locally with Docker Compose; there is no hosted demo.',
    ],
    learned:
      'Deciding what happens at each point of failure, and saying what the guarantees do not cover.',
  },
  {
    slug: 'csv-report-function',
    title: 'CSV Report Function',
    tagline: 'Upload a CSV and get back a PDF report with statistics and charts, from a serverless function.',
    stack: ['Python', 'Serverless', 'AWS Lambda handler', 'Vercel', 'ReportLab', 'Docker', 'GitHub Actions'],
    image: '/img/csv-report.jpg',
    live: 'https://csv-report-function.vercel.app',
    repo: 'https://github.com/thiagoCardoso13/csv-report-function',
    problem:
      'CSV files from real spreadsheets differ in separator, encoding and decimal mark, and an upload form open to anyone has to cope with files that are broken, huge or hostile.',
    solution: [
      'One handler written for AWS Lambda events builds the report. The live demo runs it on Vercel; the Lambda version is tested in the official AWS container image, locally and in CI, but is not deployed to AWS.',
      'Delimiter, encoding and decimal mark are detected, so Spanish spreadsheets with 1,20 are read as numbers, while postal codes stay text.',
      'Size and row limits, errors that name the line, user text escaped before it reaches the PDF, and no files saved by the application.',
      '75 automated tests.',
    ],
    learned:
      'Keeping the core free of cloud code so the same handler runs in two places, and treating every uploaded file as untrusted.',
  },
  {
    slug: 'energy-demand-forecast',
    title: 'Energy Demand Forecast',
    tagline: 'Every day it forecasts the next day of Spain\'s electricity demand, hour by hour, and records how close it was.',
    stack: ['Python', 'pandas', 'scikit-learn', 'MLflow', 'FastAPI', 'Streamlit', 'GitHub Actions'],
    image: '/img/energy-forecast.jpg',
    live: 'https://energy-demand-forecast-pz2daz6h6ksbmcszecf7nl.streamlit.app/',
    repo: 'https://github.com/thiagoCardoso13/energy-demand-forecast',
    problem:
      'A forecast is easy to make look good by accident: one value from the future slipping into the features is enough. The goal was an error number that would hold in real use.',
    solution: [
      'Each forecast uses only what is known at 10:00 the day before, including the temperature forecast of that moment instead of the observed temperature. Tests tamper with later data and check that nothing changes.',
      'A rolling backtest compares gradient boosting and linear regression against a simple baseline, with runs tracked in MLflow.',
      'On a held-out period used once (September to November 2026): 2.70% mean error, against 4.94% for repeating the previous week.',
      'A scheduled GitHub Actions job records the forecast in the repository, a Streamlit dashboard shows it, and a read-only FastAPI service (run locally) serves it.',
    ],
    learned:
      'Preventing data leakage, comparing against a baseline before trusting a model, and saying where the number is optimistic.',
  },
  {
    slug: 'elche-air-quality',
    title: 'Elche Air Quality Pipeline',
    tagline: 'A daily data pipeline for the air Elche breathes: Airflow, dbt tests and a public report.',
    stack: ['Python', 'Apache Airflow', 'dbt', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    image: '/img/air-quality.jpg',
    live: 'https://thiagocardoso13.github.io/elche-air-quality/',
    repo: 'https://github.com/thiagoCardoso13/elche-air-quality',
    problem:
      'Hourly measurements arrive with gaps, invalid values and later corrections, and the legal thresholds themselves change on 12 December 2026. Running the pipeline twice must not duplicate or distort anything.',
    solution: [
      'Apache Airflow downloads the data of two stations from the European Environment Agency, loads it into PostgreSQL without duplicates and runs dbt once a day, on my own machine with Docker Compose.',
      'dbt models keep gaps visible, handle 23 and 25 hour days, and judge each hour by the rules in force on that day, with 26 automated tests plus dbt data tests.',
      'A GitHub Actions job rebuilds the public report every day with the same extraction and models.',
      'From January to 28 November 2026, ozone was above the WHO guideline on 123 days at each station, while no EU threshold was exceeded. The source data is not yet verified.',
    ],
    learned:
      'Making loads safe to repeat, putting rules and their dates in data instead of code, and separating a health guideline from a legal limit when reporting.',
  },
  {
    slug: 'telemetry-test-station',
    title: 'Telemetry & Test Station',
    tagline: 'A ground test station for a simulated pressurised tank: live telemetry, commands, alarms and test reports.',
    stack: ['Python', 'PostgreSQL', 'TypeScript', 'Fastify', 'React', 'Playwright', 'Docker', 'GitHub Actions'],
    image: '/img/telemetry-station.jpg',
    live: 'https://telemetry-test-station.onrender.com',
    repo: 'https://github.com/thiagoCardoso13/telemetry-test-station',
    problem:
      'Testing hardware means trusting what the screen says. Packets get lost or corrupted, alarms must not flicker, and every requirement needs evidence that it was checked, or a clear statement that it was not.',
    solution: [
      'A simulator sends binary telemetry over UDP, with a packet format inspired by CCSDS and ECSS (not compliant), and accepts commands and injected faults.',
      'An ingest service checks every packet, counts losses and corruption, stores readings in PostgreSQL, raises alarms and rides out short database outages.',
      'A React dashboard shows live values, charts, alarms and the result of each command. A test runner traces sequences to requirements and also lists what is not covered.',
      '128 automated tests, including browser tests in CI. Median 5 ms from simulator to browser feed, measured on a laptop. All data is synthetic.',
    ],
    learned:
      'Designing a binary protocol, treating bad input as normal (one wild packet could silence the ingest until I made it resynchronise), and reporting honestly what the tests do not cover.',
  },
  {
    slug: 'space-booking-api',
    title: 'Space Booking API',
    tagline: 'REST API to book rooms, desks and courts, with no double bookings even under concurrency.',
    stack: ['Java 21', 'Spring Boot 4', 'PostgreSQL', 'JWT', 'Docker', 'GitHub Actions'],
    image: '/img/space-booking.gif',
    live: 'https://space-booking-api-dtam.onrender.com/swagger-ui.html',
    repo: 'https://github.com/thiagoCardoso13/space-booking-api',
    problem:
      'Booking is easy until two people try to book the same slot at the same moment. The interesting part is getting that right, not only CRUD.',
    solution: [
      'The no-overlap guarantee lives in PostgreSQL (an exclusion constraint over time ranges), and tests fire parallel requests at the same slot.',
      'Business rules (opening hours, slots, limits, cancellation notice) live in one small, unit-tested policy class.',
      'The OpenAPI document is checked by a test against what the security configuration really enforces.',
      'Every push to main runs CI and deploys automatically (Render + Neon, public Docker image).',
    ],
    learned:
      'Pushing invariants down to the database, testing against a real PostgreSQL, and shipping a service end to end with CI/CD.',
  },
  {
    slug: 'data-job-market-spain',
    title: 'Data Job Market in Spain',
    tagline: 'What do data job offers in Spain actually ask for, and what does that look like in Alicante/Elche?',
    stack: ['Python', 'DuckDB', 'Streamlit', 'GitHub Actions'],
    image: '/img/job-market.png',
    live: 'https://spain-data-job-market.streamlit.app',
    repo: 'https://github.com/thiagoCardoso13/JobOffersPainel',
    problem:
      'Job boards show offers one by one. I wanted to know which skills, seniority levels, salaries and work modes the market really shows.',
    solution: [
      'Collects about 570 postings from a job-offers API, removes duplicate ads and stores them in DuckDB.',
      'Extracts skills, seniority, work mode and salary, then serves everything in an interactive dashboard.',
      'Built under a free-tier quota of 25 API calls, so sampling biases and limitations are documented openly.',
    ],
    learned:
      'Designing a data pipeline under hard constraints and being honest about what the data can and cannot say.',
  },
  {
    slug: 'chat-with-your-data',
    title: 'Chat With Your Data (text to SQL)',
    tagline: 'An AI agent that picks the tables, writes the SQL, runs it, draws a chart and explains the result.',
    stack: ['Python', 'LangGraph', 'DuckDB', 'Streamlit', 'Plotly'],
    image: '/img/text-to-sql.jpg',
    live: 'https://projectaiagent-pgybf64azfpyftzwls2l2t.streamlit.app/',
    repo: 'https://github.com/thiagoCardoso13/Project_AI_Agent',
    problem:
      'Business users have questions but not SQL. An agent has to be useful without being allowed to break anything.',
    solution: [
      'A LangGraph agent with tools to list tables, describe them, execute SQL and create charts.',
      'A safety layer restricts what queries can run, and every answer shows a timeline of the tools it used.',
      'Works with several LLM providers (Gemini, Groq, OpenRouter, Ollama).',
    ],
    learned: 'Tool-using agents, guardrails around generated SQL, and making agent behaviour visible to the user.',
  },
  {
    slug: 'spain-paperwork-assistant',
    title: 'Spain Paperwork Assistant (RAG)',
    tagline: 'A chat that answers NIE, empadronamiento, health card and degree recognition questions, citing the official page.',
    stack: ['Python', 'Streamlit', 'ChromaDB', 'fastembed', 'Gemini', 'GitHub Actions'],
    image: '/img/paperwork-assistant.jpg',
    live: 'https://spain-paperwork-assistant-y7ancesxw2rncyukxz8r5s.streamlit.app/',
    repo: 'https://github.com/thiagoCardoso13/spain-paperwork-assistant',
    problem:
      'Paperwork information for foreigners is scattered across ministries and councils, written in administrative Spanish, and a generic chatbot will confidently invent fees and deadlines.',
    solution: [
      'Retrieval over twelve official pages with a free, local multilingual embedding model and a ChromaDB index committed to the repo.',
      'Every answer cites the page it comes from, and the app refuses instead of guessing when nothing relevant is found.',
      'Hybrid search (semantic + keyword) and an evaluation set that measures retrieval: 95% on the tuning questions and 88% on questions written after tuning, up from 79%.',
      'Runs entirely on free services, with model fallback and a per-session question limit to protect the free quota.',
    ],
    learned:
      'Retrieval quality is mostly about chunking, hybrid search and honest evaluation, not the model: measuring found a bug that cut words in half, and a held-out set kept me from fooling myself. I also removed a change that did not help the numbers.',
  },
  {
    slug: 'job-application-agent',
    title: 'Job Application Agent',
    tagline: 'An AI agent that reads recruiter emails, updates a tracker, flags deadlines and drafts follow-ups.',
    stack: ['Python', 'LangGraph', 'Gemini', 'Gmail API', 'Streamlit', 'GitHub Actions'],
    image: '/img/job-agent.jpg',
    live: 'https://job-application-agent-xxdsl3jntxsgwh9ctxkwbf.streamlit.app/',
    repo: 'https://github.com/thiagoCardoso13/job-application-agent',
    problem:
      'After about 190 applications, the replies were scattered across my inbox: interview invitations, tests, rejections and automatic confirmations. Keeping track by hand was slow and I was missing things.',
    solution: [
      'A LangGraph agent classifies each email (English or Spanish), extracts company, role and date, updates a tracker and flags deadlines in the next 48 hours.',
      'Business rules live in code, not in the prompt: a stage never goes backwards, a rejection is final, and unclear emails go to a review queue.',
      'Gmail access is read-only and follow-ups are only drafted, never sent. The public demo uses synthetic emails only.',
      'On 30 labelled emails the model got 100% of categories right against 63% for a generic keyword baseline. The set is synthetic, so I treat it as a pipeline check, not a benchmark.',
    ],
    learned:
      'Keeping the rules that must not break out of the prompt, writing a fair baseline (my first one, tuned on my own data, scored 100% and proved nothing), and making an agent fail gracefully on free-tier quotas.',
  },
];
