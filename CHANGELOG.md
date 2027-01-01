# Changelog

## [0.10.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.9.1...a-1412-v0.10.0) (2027-01-01)


### Features

* **blog:** add category tag dropdown filter next to blog search ([fb145be](https://github.com/Avin1731/XtePort.nx-1412/commit/fb145bee5d9447fdd2c7319373eeed281620cbcb))
* polish UX, project detail preview, and domain-ordered tech stack ([49477bc](https://github.com/Avin1731/XtePort.nx-1412/commit/49477bcf9a4fe6e0a2752c95bd2d0e0a6110fb90))
* **projects:** add project detail page layout with sticky sidebar and placeholders ([a5b6a95](https://github.com/Avin1731/XtePort.nx-1412/commit/a5b6a9560137497458ae03eec7687b5a83d04642))
* **projects:** link project cards and admin preview to detail page ([4933720](https://github.com/Avin1731/XtePort.nx-1412/commit/49337209d36457c60b1fbb7d3bfe09a6f48cec73))
* **tech:** add drag-and-drop domain and item ordering with DB persistence ([fc14d38](https://github.com/Avin1731/XtePort.nx-1412/commit/fc14d38210df83e7287e8c5aa01e9fbfa6644265))
* **tech:** add searchable preset tech catalog with 1-click domain add ([c4f6c21](https://github.com/Avin1731/XtePort.nx-1412/commit/c4f6c21e7baedbbc625e3573336dd11fb8e123f9))
* **tech:** group tech stack by domain with automatic SVG logos ([c056c19](https://github.com/Avin1731/XtePort.nx-1412/commit/c056c19b59fc173e69a6f1e3893f39007aabccb3))
* **tech:** support creating empty domains and deleting unused domains ([f6ed209](https://github.com/Avin1731/XtePort.nx-1412/commit/f6ed20975b5db6f703ab297a81a7ac648c2f1a65))
* **ui:** add mobile navbar drawer and refine user nav and notifications ([2790c42](https://github.com/Avin1731/XtePort.nx-1412/commit/2790c4257d49e76b47ba022b24c4e5a3675033fa))
* **ui:** add TextReveal and SectionHeading editorial components ([160c7e4](https://github.com/Avin1731/XtePort.nx-1412/commit/160c7e49b34b0722ba1c993d560f3723aa5886d2))
* **ui:** polish UX, responsive shells, tech domains, and project detail preview ([21dc3cd](https://github.com/Avin1731/XtePort.nx-1412/commit/21dc3cd23dcdfd91c615f6766d6984d1f97b7207))
* **ux:** hide page scrollbar and auto-close chat on scroll or outside click ([0dd2080](https://github.com/Avin1731/XtePort.nx-1412/commit/0dd208080fbab5531d96387008febc3eafa9e808))


### Bug Fixes

* **dashboard:** guard nullable post viewCount formatting ([4aa0790](https://github.com/Avin1731/XtePort.nx-1412/commit/4aa0790a0621a0ebe17bec6ff8a4e9b0e656d4fa))
* **e2e:** use exact navigation label for mobile drawer assertion ([c708063](https://github.com/Avin1731/XtePort.nx-1412/commit/c7080638786018b4e098c58d094d1feb0b6a34d8))
* **motion:** prevent SSR hydration mismatch in FadeIn reduced-motion path ([24f5b31](https://github.com/Avin1731/XtePort.nx-1412/commit/24f5b31d416a381ee10404c8a828d4d02231725b))
* **ui:** polish footer spacing, github repo truncation, and e2e search selector ([67a0e5e](https://github.com/Avin1731/XtePort.nx-1412/commit/67a0e5e2586f40289f228ffdb3571c48795e0938))
* **ui:** show +N tag overflow indicator and use raw tag for blog filter link ([17c43e6](https://github.com/Avin1731/XtePort.nx-1412/commit/17c43e6cf5f966096b86b79199a79fb4b6be5400))


### Performance Improvements

* **ssr:** add Data Cache for translations and GitHub SSR plus dashboard skeleton ([ea885e2](https://github.com/Avin1731/XtePort.nx-1412/commit/ea885e231ca82ec3c13a12e0d983a3800e5cd4e1))

## [0.9.1](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.9.0...a-1412-v0.9.1) (2026-12-31)


### Bug Fixes

* **deps:** replace dependency framer-motion with motion ^14.14.0 ([e7b8fbe](https://github.com/Avin1731/XtePort.nx-1412/commit/e7b8fbe1ab67a494135d2e9b6c3ce17c775cf7e0))
* **deps:** replace dependency framer-motion with motion ^14.14.0 ([6122add](https://github.com/Avin1731/XtePort.nx-1412/commit/6122add5e2de09d4c128d4c47aa95b3b6af0adb4))
* **deps:** update nextjs-stack to v16.5.3 ([#49](https://github.com/Avin1731/XtePort.nx-1412/issues/49)) ([8f45148](https://github.com/Avin1731/XtePort.nx-1412/commit/8f4514851dfd75a79edb97c22f3b643c29755044))
* **ui:** update framer-motion imports to motion/react ([f8a7c5d](https://github.com/Avin1731/XtePort.nx-1412/commit/f8a7c5d159b34b19facf83e1a441d797c43ad8ed))

## [0.9.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.8.1...a-1412-v0.9.0) (2026-12-07)


### Features

* **ui:** add Axiom-style adaptive floating navbar and bidirectional scroll fade ([06ad88b](https://github.com/Avin1731/XtePort.nx-1412/commit/06ad88b5c875eb7013a8641a4135669e97d30502))


### Bug Fixes

* **ui:** adaptive navbar and directional landing animations ([e06be07](https://github.com/Avin1731/XtePort.nx-1412/commit/e06be072865df075e71709c6695c681027f276b9))
* **ui:** add directional scroll fade-in/out and smoother easing ([5ec8f3f](https://github.com/Avin1731/XtePort.nx-1412/commit/5ec8f3f8b21353288fb1dcc2bbb6266e32d2b789))
* **ui:** eliminate scroll animation jitter and apply smooth motion across all public routes ([4c3b954](https://github.com/Avin1731/XtePort.nx-1412/commit/4c3b954e2b182fdce813c3df75c9cc2c3b24c7d7))
* **ui:** render hero section immediately and refine landing motion ([05838f0](https://github.com/Avin1731/XtePort.nx-1412/commit/05838f00d3fa562e564dbc6e7704a8154b660380))
* **ui:** render hero section immediately without scroll and refine landing motion ([64d57ce](https://github.com/Avin1731/XtePort.nx-1412/commit/64d57ce61032f3bfe2c91311fdd3170f84190836))

## [0.8.1](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.8.0...a-1412-v0.8.1) (2026-12-07)


### Bug Fixes

* **ci:** switch Semantic PR Check trigger from pull_request_target to pull_request ([edfa328](https://github.com/Avin1731/XtePort.nx-1412/commit/edfa32856d6ed4cccfe0379a50f2317a13c80cf4))
* **ci:** switch Semantic PR Check trigger to pull_request ([e72fdca](https://github.com/Avin1731/XtePort.nx-1412/commit/e72fdcae34e8237b10dfc0b027b5f0158b3e8ccd))

## [0.8.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.7.0...a-1412-v0.8.0) (2026-12-07)


### Features

* add EN/ID internationalization toggle and bilingual README ([7c9fc07](https://github.com/Avin1731/XtePort.nx-1412/commit/7c9fc07cae2335c568dc0dcfd3e0c3ee53401706))
* **i18n:** add EN/ID dictionary, cookie state, provider, and navbar toggle ([c037697](https://github.com/Avin1731/XtePort.nx-1412/commit/c0376971f3b3433a4e1cb8cf284a86c7991ffd3d))
* **i18n:** localize public pages, widgets, footer, and add bilingual README ([06eed86](https://github.com/Avin1731/XtePort.nx-1412/commit/06eed8674b1c5371d9ffc1e1132e95415e80b4a2))
* **i18n:** localize tags, swap email/instagram icons, and auto-translate dynamic content ([86e7241](https://github.com/Avin1731/XtePort.nx-1412/commit/86e7241338772719cbf1314355e047cc4bb959c1))


### Bug Fixes

* **i18n:** restore hero primary CTA label to View My Work ([afcd1b9](https://github.com/Avin1731/XtePort.nx-1412/commit/afcd1b9f412745a299b64733e5c5a1af699d04bd))

## [0.7.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.6.0...a-1412-v0.7.0) (2026-12-07)


### Features

* **api:** add /api/github/activity multi-account realtime endpoint ([825006d](https://github.com/Avin1731/XtePort.nx-1412/commit/825006d712c7f8b15cea83d94b5782f1d762ad87))
* **github:** add multi-account GitHub GraphQL/REST service and unified social icons ([912f1ec](https://github.com/Avin1731/XtePort.nx-1412/commit/912f1ecffb11b145c0b62cf5434d8e167f2480d3))
* **github:** display up to 3 language tags with +N overflow badge ([498cd67](https://github.com/Avin1731/XtePort.nx-1412/commit/498cd67721c47a3c411aa96d4b059d137a610178))
* multi-account GitHub Live Widget & unified social links ([e8cb1a9](https://github.com/Avin1731/XtePort.nx-1412/commit/e8cb1a930c01ab372e55053ec47fa5ecf328649c))
* **ui:** add multi-account GitHub widget and unified social links ([ac5b4e9](https://github.com/Avin1731/XtePort.nx-1412/commit/ac5b4e9aa2fa31713cf467bea8d3844bd5c70d68))


### Bug Fixes

* **github:** fetch actual commit and PR contributed repositories per account ([31ad837](https://github.com/Avin1731/XtePort.nx-1412/commit/31ad837078f0f0d72ccc75d9e2e1bb59a3069345))
* **ui:** prevent horizontal overflow in GitHub widget on mobile viewports ([df0cb4c](https://github.com/Avin1731/XtePort.nx-1412/commit/df0cb4c3c752a54fbd4b8b06ae956c6a585449b7))
* **ui:** separate repos per account, prevent text selection, and reorder nav/socials ([f64bffe](https://github.com/Avin1731/XtePort.nx-1412/commit/f64bffeaa7dde7a0ee1c5b39814bc8e9ee4628c5))
* **ui:** show primary github in social links and improve widget click targets ([8dffe3b](https://github.com/Avin1731/XtePort.nx-1412/commit/8dffe3b1a2a6db259ac625ae43ba0a9c93976576))

## [0.6.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.5.0...a-1412-v0.6.0) (2026-12-07)


### Features

* **ai:** add portfolio RAG context builder, prompt guardrails, and quota rate limiter ([ed5e796](https://github.com/Avin1731/XtePort.nx-1412/commit/ed5e7968c9d1a790a888ec2ee197422f868db2c6))
* **api:** add /api/chat endpoint with validation, rate limiting, and fallback ([9b94ec2](https://github.com/Avin1731/XtePort.nx-1412/commit/9b94ec24bf9ac8df310ffdf66001d1ba02ede5e4))
* **chat:** upgrade ChatWidget with AI RAG responses, internal references, and admin forwarding ([2db71d9](https://github.com/Avin1731/XtePort.nx-1412/commit/2db71d978ace8f3656bd70b387798d8757429d17))
* **db:** add ai_chat_usage table for chatbot rate limit and quota guard ([be81dd7](https://github.com/Avin1731/XtePort.nx-1412/commit/be81dd7a12dc652cf9892cb4c17a7caebd61c6e6))


### Bug Fixes

* **ai:** use gemini-3.5-flash-lite as default free tier model ([9aebb9f](https://github.com/Avin1731/XtePort.nx-1412/commit/9aebb9f6432641d44e03d23abd7b8306e0ef160d))
* **e2e:** use exact Explore Projects link locator in ai-chatbot test ([baae514](https://github.com/Avin1731/XtePort.nx-1412/commit/baae5149f37755b4f15072616189e06f64e5985a))

## [0.5.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.4.1...a-1412-v0.5.0) (2026-12-07)


### Features

* **api:** implement semesters, multi-period/repo projects, certificates, and post link APIs ([bebfaab](https://github.com/Avin1731/XtePort.nx-1412/commit/bebfaabbb3e747ba0c69b14f76599c3aa1591c96))
* **dashboard:** add edit mode for existing projects ([74324ef](https://github.com/Avin1731/XtePort.nx-1412/commit/74324eff4d233209cb8e1982dd61d4e33511661e))
* **dashboard:** add semester manager, multi-period/repo project form, certificates CMS, and blog link ([71f6909](https://github.com/Avin1731/XtePort.nx-1412/commit/71f69098f64dea96656c601cc7a6215326b048f7))
* **db:** add semesters, project periods/repos, certificates, and post link ([7102e22](https://github.com/Avin1731/XtePort.nx-1412/commit/7102e22b611189e9d221e9d8fdcfb314457e3ec5))
* **notifications:** send email alert to admin on new messages and guestbook posts ([8a5c1fa](https://github.com/Avin1731/XtePort.nx-1412/commit/8a5c1faa9ac0ca15b87c363309f455cb4f1084ac))
* **ui:** update home showcase, multi-repo/period projects UI, certificates gallery, and story links ([9689785](https://github.com/Avin1731/XtePort.nx-1412/commit/968978534be083cfde7d391c2912da4a11767344))

## [0.4.1](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.4.0...a-1412-v0.4.1) (2026-11-19)


### Bug Fixes

* **ci:** package .next artifact as tarball for upload-artifact v4 ([36a74c9](https://github.com/Avin1731/XtePort.nx-1412/commit/36a74c9341241f8e99ce14be09464fe75763560c))

## [0.4.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.3.0...a-1412-v0.4.0) (2026-11-19)


### Features

* **polish:** implement Phase 9 SEO, skeletons, error boundaries, and mobile checks ([8a4c442](https://github.com/Avin1731/XtePort.nx-1412/commit/8a4c4420317d415c4aad437bc09520122d65219b))
* **release:** promote Phase 9 polish, SEO, and production domain updates to main ([35ff1cb](https://github.com/Avin1731/XtePort.nx-1412/commit/35ff1cbf2829a71bcec024bce5dbba9ec483ff94))
* **seo:** add dynamic metadata, sitemap, and robots config ([f278563](https://github.com/Avin1731/XtePort.nx-1412/commit/f2785630babddb4efdc35deaeef1ccefe865d90b))
* **ui:** add custom not-found and error boundary pages ([fba1840](https://github.com/Avin1731/XtePort.nx-1412/commit/fba18408c744447e68ba72e4faaf2de85665655f))
* **ui:** add skeleton loading states for public routes ([7d8b4ac](https://github.com/Avin1731/XtePort.nx-1412/commit/7d8b4ac5fef454b117f0a19c07981186ccd3c115))


### Bug Fixes

* **ui:** prevent mobile horizontal overflow on home sections ([6de21d5](https://github.com/Avin1731/XtePort.nx-1412/commit/6de21d5a477a02f6a002766f4ac341a67b057658))

## [0.3.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.2.1...a-1412-v0.3.0) (2026-11-19)


### Features

* **email:** add centralized Resend mail helper with replyTo support ([6a945e6](https://github.com/Avin1731/XtePort.nx-1412/commit/6a945e667928035c77aa0ba6aa889945df5963ce))


### Bug Fixes

* **email:** migrate email actions to centralized xteonlyone.my.id sender ([b834a43](https://github.com/Avin1731/XtePort.nx-1412/commit/b834a437bcc3e1bf8880a5e315886b68b350e0e4))
* **email:** migrate Resend sender to xteonlyone.my.id with replyTo ([4413321](https://github.com/Avin1731/XtePort.nx-1412/commit/441332166cd2f5b4efa545efe8a8473d8deed496))

## [0.2.1](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.2.0...a-1412-v0.2.1) (2026-11-18)


### Bug Fixes

* **auth:** split edge-safe auth config and fix theme toggle ([fbd955d](https://github.com/Avin1731/XtePort.nx-1412/commit/fbd955d048a2ce52708d84769e9c854fa2120cd1))

## [0.2.0](https://github.com/Avin1731/XtePort.nx-1412/compare/a-1412-v0.1.0...a-1412-v0.2.0) (2026-11-16)


### Features

* A.implement blog engine (admin dashboard, schema, and server actions) ([8105afe](https://github.com/Avin1731/XtePort.nx-1412/commit/8105afe9413fffa156c7630f213e9a8d2bf421b9))
* A.implement multi-image gallery with carousel support, schema update, and dual upload mode ([e5ee26a](https://github.com/Avin1731/XtePort.nx-1412/commit/e5ee26a7e78df0852eee71a4374c6323c046054d))
* A.implement public blog pages with pagination, carousel gallery, and markdown support ([6ed7dd5](https://github.com/Avin1731/XtePort.nx-1412/commit/6ed7dd542b9265fe6504807d85a6e2970ad87092))
* A.implement tag filtering, glassmorphism delete dialog, and fix dashboard client components ([d63a0ff](https://github.com/Avin1731/XtePort.nx-1412/commit/d63a0ff322a4669b78ed676e19e8a2f2348f7bec))
* A.integrate Cloudinary for image uploads, custom dropzone, and cleanup UploadThing ([88b42f1](https://github.com/Avin1731/XtePort.nx-1412/commit/88b42f19e74b479a323f1ea5ec39536d8d6c5642))
* A.setup blog engine backend (schema, db config, server actions) ([ebab71a](https://github.com/Avin1731/XtePort.nx-1412/commit/ebab71a999d0bf8b94eb618669a25f0923bcdb9e))
* A.update like system, view counter, and fix db schema ([6ac5ab1](https://github.com/Avin1731/XtePort.nx-1412/commit/6ac5ab1b1858f5c65728c93d7f618fe0e65ec40f))
* add notification bell, optimize navbar home link, and admin dashboard trigger ([8e12618](https://github.com/Avin1731/XtePort.nx-1412/commit/8e126186ffc249fa42d3c1be2404ec1537429419))
* add social schema (replies, likes, notifs) and server actions ([2959fe4](https://github.com/Avin1731/XtePort.nx-1412/commit/2959fe417476260880e8c97df3a4dada3164c627))
* add unique visitor stats and update dashboard card styles ([3b6a559](https://github.com/Avin1731/XtePort.nx-1412/commit/3b6a5599a70f516165820e697736542fced82728))
* **analytics:** implement visitor tracking with ip and user agent logging ([d4ea961](https://github.com/Avin1731/XtePort.nx-1412/commit/d4ea961367c472514b4035e8896009dfeaa68f1f))
* **chat:** implement full message system with admin inbox ([e8c6b55](https://github.com/Avin1731/XtePort.nx-1412/commit/e8c6b55c089f43495e8b1bb94d5f5ffaaaa50c2a))
* **chat:** implement premium chat widget with animated ui and smooth scroll ([36bbd3f](https://github.com/Avin1731/XtePort.nx-1412/commit/36bbd3f49a416e049516e53ba0a3e4474954d32a))
* **cms:** implement project management with CRUD actions and UI ([2e8b98e](https://github.com/Avin1731/XtePort.nx-1412/commit/2e8b98e126f03c59e387e598d8831526ee372882))
* complete admin guestbook dashboard with manual query, thread view, and read status logic ([2827c72](https://github.com/Avin1731/XtePort.nx-1412/commit/2827c72c962cf66b97c19ffbfe6789d56e199b1f))
* complete auth integration and login ui ([25da7db](https://github.com/Avin1731/XtePort.nx-1412/commit/25da7dbdb66b0062328cf30b49bf3000156dc0d0))
* **content:** implement profile/about engine and public projects pages ([77da35f](https://github.com/Avin1731/XtePort.nx-1412/commit/77da35ff4b7936bf74c91a7dd121d968f8fe018e))
* create framer motion wrapper component ([5afacb0](https://github.com/Avin1731/XtePort.nx-1412/commit/5afacb08838f7f6050a4348551bd8634a8be13bd))
* **dashboard:** add stats cards and setup projects schema with actions ([e1029cd](https://github.com/Avin1731/XtePort.nx-1412/commit/e1029cd5669f9e6ba81a4ec9cb48e6594fc6727a))
* **dashboard:** implement tech stack cms and optimize admin ui layout ([838ff3b](https://github.com/Avin1731/XtePort.nx-1412/commit/838ff3bdf994d9b06c926d1a059ce3f1469a116e))
* **dashboard:** setup admin layout and sidebar structure ([0b0861a](https://github.com/Avin1731/XtePort.nx-1412/commit/0b0861af21df326c5e139542029784a7df99c690))
* define database schemas ([9467188](https://github.com/Avin1731/XtePort.nx-1412/commit/94671886bf9ecffc20eeb691fd173ce8acee6874))
* enhance admin guestbook with reply/like actions, thread UI polish, and dashboard chat visibility logic ([be83cd0](https://github.com/Avin1731/XtePort.nx-1412/commit/be83cd07b3ff7918d5b5f7b8f5fab872982976d8))
* enhance admin guestbook with reply/like actions, thread UI polish, emails, and chat logic ([5429048](https://github.com/Avin1731/XtePort.nx-1412/commit/54290481a55ee1b4ace777111cc3b27890dad508))
* **guestbook:** implement public guestbook and admin moderation ([4d7bb77](https://github.com/Avin1731/XtePort.nx-1412/commit/4d7bb7717ef62f151e07fe5292c9bb389c28592a))
* implement admin email reply system via Resend and upgrade inbox UI ([3042981](https://github.com/Avin1731/XtePort.nx-1412/commit/3042981f305d253acda3bad5cac31053761617d0))
* implement admin thread view and delete reply logic using manual queries ([978d03a](https://github.com/Avin1731/XtePort.nx-1412/commit/978d03a367ba3dde6939adc23e63bffb0a804207))
* implement dark mode toggle ([b9c9b5a](https://github.com/Avin1731/XtePort.nx-1412/commit/b9c9b5a293fe4e940a15f4f95f5e0f1e6f2ee195))
* implement email loop notification via Resend + Custom Domain and update docs ([6bfef68](https://github.com/Avin1731/XtePort.nx-1412/commit/6bfef68f9f827381285130b6d98152f7175d5744))
* implement notification center and fix logout redirect ([bf0a2e1](https://github.com/Avin1731/XtePort.nx-1412/commit/bf0a2e10fe23262a76269d90f00704bfe698b080))
* implement reply likes and threaded mentions ([9f6b99d](https://github.com/Avin1731/XtePort.nx-1412/commit/9f6b99db7b063cae839fd96cf4ee035bf02e5586))
* implement role-based middleware protection ([74d899b](https://github.com/Avin1731/XtePort.nx-1412/commit/74d899b205005dfe4d2fe7d65b076de0d321d0b9))
* implement social UI (optimistic like, reply dialog) and fix avatar image policy ([1c5f4ed](https://github.com/Avin1731/XtePort.nx-1412/commit/1c5f4ed525b76917953fe9b5d2023e82e6fd03a7))
* improve admin inbox notification badge ([a338f2e](https://github.com/Avin1731/XtePort.nx-1412/commit/a338f2e55c50ed50d26c6cdf678502c4a3232cb2))
* **search:** implement global search across blog and projects ([827cb9b](https://github.com/Avin1731/XtePort.nx-1412/commit/827cb9b84074f2c2a34e132c500f1a18e4c14916))
* upgrade guestbook to forum v2 and add admin inbox notification badge ([0f06ea3](https://github.com/Avin1731/XtePort.nx-1412/commit/0f06ea3af6d43b3b092e2f78d33c3e298c86754a))


### Bug Fixes

* **blog:** support markdown tables and setup auto-versioning ([7b2744a](https://github.com/Avin1731/XtePort.nx-1412/commit/7b2744a1eb6ed3bccfbd45f288fc38fa9e5abab3))
* **lockfile:** sync pnpm-lock.yaml with remark-gfm ([20c3e52](https://github.com/Avin1731/XtePort.nx-1412/commit/20c3e52317346a8d7f0b8370b352693d4cef3826))
* multiple guestbook bugs - reply form focus, like button state, avatar display, date formatting, topic filtering, mobile responsiveness, form validation, and performance optimizations ([e848625](https://github.com/Avin1731/XtePort.nx-1412/commit/e84862553649079d44cedee13876ef7b4d3215ba))
* resolve email template rendering issues by using inline styles a… ([a8bdf7b](https://github.com/Avin1731/XtePort.nx-1412/commit/a8bdf7b564b2b5dfe637d5f6dcea306a43d148fd))
* resolve email template rendering issues by using inline styles and update logo source ([4d6d8e1](https://github.com/Avin1731/XtePort.nx-1412/commit/4d6d8e146143927fe2be5b098fcc555cb86a155a))
